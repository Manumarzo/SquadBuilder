const express = require('express');
const router = express.Router();
const passport = require('passport');
const bcrypt = require('bcryptjs');
const db = require('../db');

//rotta base che renderizza la vista "login.ejs"
router.get('/', (req, res) => {
    const { error, success } = req.session;
    req.session.error = null;
    req.session.success = null;
    res.render('login', { error, success });
});

//gestisce la registrazione di un utente
router.post('/register', async (req, res) => {
    const { username, email, password, confirmPassword } = req.body;

    try {
        if (password !== confirmPassword) {
            req.session.error = "Le password non corrispondono";
            return res.redirect('/autenticazione');
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            req.session.error = "Indirizzo email non valido";
            return res.redirect('/autenticazione');
        }

        const existingUser = await db('utente').where({ username }).first();
        if (existingUser) {
            req.session.error = "Username già in uso";
            return res.redirect('/autenticazione');
        }

        const existingEmail = await db('utente').where({ email }).first();
        if (existingEmail) {
            req.session.error = "Indirizzo email già in uso";
            return res.redirect('/autenticazione');
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        await db('utente').insert({ username, email, password: hashedPassword });

        req.session.success = "Registrazione avvenuta con successo. Fai il login per creare la tua squadra!";
        res.redirect('/autenticazione');

    } catch (error) {
        console.error("Errore durante la registrazione:", error);
        req.session.error = "Errore durante la registrazione";
        res.redirect('/autenticazione');
    }
});

//gestisce il login di un utente
router.post('/login', (req, res, next) => {
    passport.authenticate('local', (err, user, info) => {
        if (err) {
            req.session.error = "Errore durante l'autenticazione";
            return res.redirect('/autenticazione');
        }
        if (!user) {
            req.session.error = info.message || "Credenziali non valide";
            return res.redirect('/autenticazione');
        }
        req.logIn(user, (err) => {
            if (err) {
                req.session.error = "Errore durante il login";
                return res.redirect('/autenticazione');
            }
            res.redirect('/');
        });
    })(req, res, next);
});

//gestisce il logout di un utente
router.get('/logout', (req, res) => {
    req.logout((err) => {
        if (err) {
            console.error("Errore durante il logout:", err);
            return res.status(500).json({ error: "Errore durante il logout" });
        }
        res.redirect('/');
    });
});

//controlla se l'utente è loggato o meno
router.get('/isLogged', (req, res) => {
    if (req.isAuthenticated()) {
        res.json({
            isAuthenticated: true,
            username: req.user.username
        });
    } else {
        res.json({
            isAuthenticated: false,
            username: null
        });
    }
});

module.exports = router;
