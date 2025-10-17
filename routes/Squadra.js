const express = require('express');
const router = express.Router();
const db = require('../db');

//rotta che permette di ottenere i personaggi all'interno della squadra di un utente
router.get('/', async (req, res) => {
    try {
        const user = req.user?.username;

        if (!user) {
            return res.status(400).json({ error: 'Devi essere registrato per avere una squadra', personaggi: null });
        }

        const squadra = await db('squadra')
            .select('*')
            .where('username', user);

        if (squadra.length === 0) {
            return res.status(404).json({ error: 'Ancora nessun personaggio nella tua squadra!', personaggi: [] });
        }

        const personaggi = await db('squadra')
            .join('personaggio', 'squadra.id_personaggio', '=', 'personaggio.id')
            .select('personaggio.*')
            .where('squadra.username', user);

        res.status(200).json(personaggi);

    } catch (err) {
        res.status(500).json({ error: 'Errore nel database, impossibile caricare i personaggi della squadra', personaggi: [] });
    }
});

//rotta che gestisce l'aggiunta di un personaggio alla squadra
router.post('/add', async (req, res) => {
    try {
        const { characterId } = req.body;
        const username = req.user?.username;
        
        //se l'utente non è autenticato restituisce un messaggio d'errore
        if (!username) {
            return res.status(401).json({ error: 'Utente non autenticato' });
        }

        const count = await db('squadra')
            .where({ username })
            .count('* as numPersonaggi')
            .first();

        if (count.numPersonaggi >= 3) {
            return res.status(400).json({ error: 'Hai già 3 personaggi nella tua squadra' });
        }

        await db('squadra').insert({ id_personaggio: characterId, username });
        res.status(200).json({ success: true });

    } catch (error) {
        res.status(500).json({ error: 'Errore nel database' });
    }
});

//rotta che gestisce la rimozione di un personaggio dalla squadra di un utente
router.post('/remove', async (req, res) => {
    try {
        const { characterId } = req.body;
        const username = req.user?.username;
        
        if (!username) {
            return res.status(401).json({ error: 'Utente non autenticato' });
        }

        await db('squadra').where({ id_personaggio: characterId, username }).del();
        res.status(200).json({ success: true });

    } catch (error) {
        res.status(500).json({ error: 'Errore nel database' });
    }
});

module.exports = router;
