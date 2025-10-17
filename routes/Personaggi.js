const express = require('express');
const router = express.Router();
const db = require('../db');

//multer è un middleware per la gestione del caricamento dei file nei form, che aggiunge un oggetto body e un file alla richiesta
const multer = require('multer');
//path libreria per gestire i percorsi dei file
const path = require('path');
const fs = require('fs');

// Configurazione di multer per il caricamento delle immagini
const storage = multer.diskStorage({
    destination: function(req, file, cb) {
        cb(null, path.join(__dirname, '../public/imgs/characters')); // Salva le immagini nella cartella imgs/charachters
    },
    filename: function(req, file, cb) {
        cb(null, `${Date.now()}_${file.originalname}`); // Assegna un nome unico all'immagine
    }
});

//upload indica dove devono essere caricati i file
const upload = multer({ storage: storage });

//rotta che permette di ottenere una lista di personaggi in base a diversi parametri
router.get('/', async (req, res) => {
    try {
        const categoria = req.query.categoria || 'all';
        const nome = req.query.nome || '';
        const id_personaggio = req.query.id || '';
        const utenteUsername = req.user?.username;

        let query = db('personaggio').select('*');

        //se c'è una categoria particolare vengono presi solo i personaggi della stessa
        if (categoria !== 'all') {
            query = query.where({ categoria });
        }

        //se viene fatta una ricerca dall'utente, vengono restituiti tutti i personaggi che corrispondono a quella ricerca
        if (nome) {
            query = query.where('nome', 'like', `%${nome}%`);
        }

        //se l'utente è loggato restituisce solo i personaggi che non fanno parte della sua squadra
        if (utenteUsername) {
            query = query.whereNotIn('id', function() {
                this.select('id_personaggio')
                    .from('squadra')
                    .where('username', utenteUsername);
            });
        }

        //se il campo id nella richiesta non è nullo viene restituito quel personaggio in particolare
        if(id_personaggio) {
            query = query.where({ id: id_personaggio });
        }

        const personaggi = await query;
        res.json(personaggi);
    } catch (err) {
        res.status(500).send({ error: 'Errore nel database, impossibile caricare i personaggi' });
    }
});

//rotta che gestisce l'aggiunta di un personaggio al database
router.post('/add', upload.single('character-image'), async (req, res) => {
    try {
        const { name, description, category, value } = req.body;

        if (!req.file) {
            return res.status(400).json({ error: 'Inserisci un\'immagine per poter aggiungere un personaggio al database.' });
        }

        if(!value || !name || !description){
            return res.status(400).json({ error: 'Compila tutti i campi per poter aggiungere un personaggio al database' });
        }

        if(parseInt(value) <1 || parseInt(value) >10){
            return res.status(400).json({ error: 'Inserisci un valore compreso tra 1 e 10' });
        }

        const src = `/imgs/characters/${req.file.filename}`;

        const nuovoPersonaggio = {
            nome: name,
            descrizione: description,
            categoria: category,
            valore: parseInt(value),
            src: src
        };

        await db('personaggio').insert(nuovoPersonaggio);

        res.status(200).json({ message: 'Personaggio aggiunto con successo!' });
    } catch (err) {
        res.status(500).send({ error: 'Errore nel database, impossibile aggiungere il personaggio.' });
    }
});

//rotta che gestisce la rimozione di un personaggio nel database
router.post('/remove', async (req, res) => {
    try {
        const { characterId } = req.body;

        const personaggio = await db('personaggio').where({ id: characterId }).first();

        if (!personaggio) {
            return res.status(404).json({ error: 'Personaggio non trovato.' });
        }

        // Recupero il percorso completo dell'immagine da eliminare
        const imagePath = path.join(__dirname, '../public', personaggio.src);

        // Elimino l'immagine dalla cartella
        fs.unlink(imagePath, async (err) => {
            if (err) {
                return res.status(500).json({ error: 'Errore nella rimozione dell\'immagine del personaggio.' });
            }
        });

        // Elimina il personaggio dal database
        await db('personaggio').where({ id: characterId }).del();
        res.status(200).json({ success: true });

    } catch (error) {
        res.status(500).json({ error: 'Errore nel database, impossibile rimuovere il personaggio' });
    }
});

//rotta che gestisce la modifica di un personaggio nel database
router.post('/modify', async (req, res) => {
    try {
        const { id, name, description, category, value } = req.body;

        if (!id) {
            return res.status(400).json({ error: 'ID del personaggio mancante.' });
        }

        if(!value || !name || !description){
            return res.status(400).json({ error: 'Compila tutti i campi per poter modificare un personaggio' });
        }

        if(parseInt(value) <1 || parseInt(value) >10){
            return res.status(400).json({ error: 'Inserisci un valore compreso tra 1 e 10' });
        }

        const personaggioModificato = {
            id: id,
            nome: name,
            descrizione: description,
            categoria: category,
            valore: parseInt(value)
        };

        const result = await db('personaggio')
            .where({ id })
            .update(personaggioModificato);

        if (result) {
            res.status(200).json({ message: 'Personaggio modificato con successo!' });
        } else {
            res.status(404).json({ error: 'Personaggio non trovato.' });
        }
    } catch (err) {
        res.status(500).send({ error: 'Errore nel database, impossibile modificare il personaggio.' });
    }
});

module.exports = router;
