const express = require('express');
const router = express.Router();

//rotta base per la visualizzazione della homepage del sito
router.get("/", async (req, res) => {
    try {
        // Renderizza la vista 'index' come risposta alla richiesta GET.
        res.render('index');
    } catch (err) {
        // In caso di errore, stampa il messaggio di errore nella console del server.
        console.error(err.message);
        // Invia una risposta di errore al client con stato 500 e un messaggio di errore dettagliato.
        res.status(500).send({ error: "Errore impossibile visualizzare la pagina " + err.message });
    }
});

module.exports = router;
