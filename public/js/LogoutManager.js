/**
 * Classe che gestisce la visualizzazione del pulsante logout
 * se un utente si è autenticato
 */
class LogoutManager {
    constructor() {
        this.loginLogoutButton = document.getElementById('login-logout');
        
        // Inizializza il gestore al caricamento del DOM
        document.addEventListener("DOMContentLoaded", () => {
            this.initialize();
        });
    }

    /**
     * Controlla se un utente è loggato o meno,
     * se si modifca il testo del bottone del login in logout e gli assegna
     * un nuovo comportamento al click
     */
    async initialize() {
        try {
            // Controlla lo stato di autenticazione
            const response = await fetch('/autenticazione/isLogged');
            const data = await response.json();

            if (data.isAuthenticated) {
                // Se l'utente è autenticato, cambia il testo del pulsante
                this.loginLogoutButton.textContent = "Logout";

                this.loginLogoutButton.addEventListener('click', (event) => {
                    event.preventDefault(); // Previene il comportamento di default del link
                    this.handleLogout();
                });
            }
        } catch (error) {
            console.error('Errore nel controllo dello stato di autenticazione:', error);
        }
    }

    /**
     * Fa effettuare il logout ad un utente
     */
    async handleLogout() {
        try {
            // Effettua il logout
            await fetch('/autenticazione/logout', { method: 'GET' });
            // Reindirizza alla home page dopo il logout
            window.location.href = '/';
        } catch (error) {
            console.error('Errore durante il logout:', error);
        }
    }
}

export default LogoutManager;