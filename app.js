const express = require('express');
const app = express();

const db = require('./db');
const port = 3000;

const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const session = require('express-session');
const bcrypt = require('bcryptjs');

// Configuro la strategia locale per l'autenticazione
passport.use(new LocalStrategy(
    async (username, password, done) => {
        try {
            const user = await db('utente').where({ username }).first();
            if (!user) {
                return done(null, false, { message: 'Username inesistente' });
            }
            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                return done(null, false, { message: 'Password errata' });
            }
            return done(null, user);
        } catch (error) {
            return done(error);
        }
    }
));

// Serializza l'utente nella sessione
passport.serializeUser((user, done) => {
    done(null, user.username);  // salvo lo username dell'utente nella sessione
});

// Deserializza l'utente dalla sessione
passport.deserializeUser(async (username, done) => {
    try {
        const user = await db('utente').where({ username }).first();
        done(null, user);  // recupero l'utente dal database
    } catch (error) {
        done(error, null);
    }
});

// gestisco il parsing dei dati del corpo della richiesta (URL)
app.use(express.urlencoded({ extended: true }));
app.use(express.json()); //gestisco i dati JSON

// Configuro le sessioni
app.use(session({
    secret: '$2a$10$6Z6IIp2q6/URag4J/YgImOc9/Eysjb0D2kfj/k5/wouEox.4LJeyi',  // 'UpoSecret2024' crittografato con bcrypt
    resave: false,
    saveUninitialized: false
}));

// Inizializzo Passport e le sessioni
app.use(passport.initialize());
app.use(passport.session());


// Configurazione del motore di template
app.set('view engine', 'ejs');
app.set('views', './views');  // Directory dove mettere i file EJS

// Uso di public come cartella per file come CSS, immagini e js
app.use(express.static('public'));

// importazione delle rotte
const index = require('./routes/Index');
const indexSquadra = require('./routes/indexSquadra');
const personaggi = require('./routes/Personaggi');
const autenticazione = require('./routes/Autenticazione');
const squadra = require('./routes/Squadra');


// Uso delle rotte
app.use('/', index);
app.use('/personaggi', personaggi);
app.use('/autenticazione', autenticazione);
app.use('/squadraAPI', squadra);
app.use('/squadra', indexSquadra)

// Avvio del server
app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});
