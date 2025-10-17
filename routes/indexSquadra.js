const express = require('express');
const router = express.Router();

//rotta base per poter visualizzare la pagina della squadra, renderizza "squadra.ejs"
router.get("/", async (req, res) => {
    try {
        // Controlla se l'utente è autenticato, e passa il suo username alla vista se lo è.
        const username = req.isAuthenticated() ? req.user.username : null;
        res.render('squadra', { username });
    } catch (err) {
        // In caso di errore, stampa il messaggio di errore nella console del server e invia un oggetto con l'errore.
        console.error(err.message);
        res.status(500).send({ error: "Errore impossibile visualizzare la pagina " + err.message });
    }
});

module.exports = router;
