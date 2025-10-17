/**
 * Classe che gestisce il testo dinamico e il link sotto le tab di login/registrazione 
 * e pulisce i campi dei form quando viene attivata una tab.
 */
class LoginManager {
    constructor() {
        this.messageElement = document.getElementById('toggle-message');
        this.linkElement = document.getElementById('toggle-link');
        this.loginTab = document.getElementById('login-tab');
        this.registerTab = document.getElementById('register-tab');
        this.initializeEvents();
    }

    /**
     * Inizializza i listener per i click sulle tab e sul link.
     */
    initializeEvents() {
        this.loginTab.addEventListener('click', () => this.updateForLogin());
        this.registerTab.addEventListener('click', () => this.updateForRegister());
        this.linkElement.addEventListener('click', (event) => this.handleLinkClick(event));
    }

    /**
     * Aggiorna il testo e il link per la tab di login e resetta i campi del form di registrazione.
     */
    updateForLogin() {
        this.messageElement.textContent = "Non sei ancora registrato?";
        this.linkElement.textContent = "Registrati!";
        this.resetFormFields('register');
    }

    /**
     * Aggiorna il testo e il link per la tab di registrazione e resetta i campi del form di login.
     */
    updateForRegister() {
        this.messageElement.textContent = "Hai già un account?";
        this.linkElement.textContent = "Login!";
        this.resetFormFields('login');
    }

    /**
     * Attiva la tab di registrazione quando viene cliccato il link.
     * @param {Event} event Evento di click.
     */
    switchToRegisterTab(event) {
        event.preventDefault();
        if (this.registerTab) {
            this.registerTab.click();
        }
    }

    /**
     * Attiva la tab di login quando viene cliccato il link.
     * @param {Event} event Evento di click.
     */
    switchToLoginTab(event) {
        event.preventDefault();
        if (this.loginTab) {
            this.loginTab.click();
        }
    }

    /**
     * Gestisce il click sul link e cambia la tab attiva in base al testo del link.
     * @param {Event} event Evento di click.
     */
    handleLinkClick(event) {
        event.preventDefault();
        if (this.linkElement.textContent === "Registrati!") {
            this.switchToRegisterTab(event);
        } else {
            this.switchToLoginTab(event);
        }
    }

    /**
     * Pulisce i campi del form della tab attiva.
     * @param {string} tab La tab attiva ('login' o 'register').
     */
    resetFormFields(tab) {
        if (tab === 'login') {
            const loginForm = document.querySelector('#login form');
            if (loginForm) {
                loginForm.reset();
            }
        } else if (tab === 'register') {
            const registerForm = document.querySelector('#register form');
            if (registerForm) {
                registerForm.reset();
            }
        }
    }
}

export default LoginManager;
