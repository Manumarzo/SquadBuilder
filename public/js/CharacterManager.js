"use strict";

//import dei template html dei modali per i form, per le card dei personaggi e per i messaggi di errore e successo
import { addModal, modifyModal, popUpModal } from "./templates/modalTemplates.js";
import { makeCard } from "./templates/cardTemplates.js";

/**
 * Classe per la gestione della visualizzazione, aggiunta (al database e alla squadra), rimozione e modifica dei personaggi
 */
class CharacterManager {
    constructor() {
        this.isLoggedIn = false;
        this.username = null; 

        document.addEventListener('DOMContentLoaded', async () => {
            await this.checkAuthentication();
            this.initCategoryLinks();
            this.initSearchForm();
            this.loadCharactersByCategory('all', 'Tutti');
            this.initAdminButton(); // Inizializzazione del pulsante Admin
        });
    }

    /**
     * Controlla che un utente sia autenticato,
     * aggiorna il valore delle variabili d'istanza username e isLoggedIn
     */
    async checkAuthentication() {
        try {
            const response = await fetch('/autenticazione/isLogged');
            const data = await response.json();
            this.isLoggedIn = data.isAuthenticated;
            this.username = data.username; // Recupera lo username dell'utente
        } catch (error) {
            console.error('Errore nel controllo dell\'autenticazione:', error);
        }
    }

    /**
     * Inizializza il pulsante dell'admin per l'aggiunta
     * di un personaggio al database
     */
    initAdminButton() {
        if (this.isLoggedIn && this.username === 'Admin') {
            const adminButton = document.createElement('button');
            adminButton.textContent = 'Aggiungi Personaggio';
            adminButton.className = 'btn btn-primary admin';
            adminButton.addEventListener('click', () => {
                this.showCharacterModal();
            });
            //aggiungo il pulsante al documento
            document.body.appendChild(adminButton);
        }
    }  
    

    /**
     * Aggiunge un event listener per il menù dropdown della categoria
     */
    initCategoryLinks() {
        const categoryLinks = document.querySelectorAll('#menuCategoria a');
        categoryLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const category = link.id;
                const categoryName = link.textContent;
                this.loadCharactersByCategory(category, categoryName);
            });
        });
    }

    /**
     * Aggiunge un event listener al form di ricerca
     */
    initSearchForm() {
        const searchForm = document.getElementById('formCerca');
        searchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const navInput = document.getElementById('NavBarInput');
            const search = navInput.value.trim();
            if (search) {
                this.loadCharactersByName(search, `Risultati per: ${search}`);
            }else if(search === '')
            {
                this.loadCharactersByCategory('all', 'Tutti');
            }
        });
    }

    /**
     * Richiede al database tutti i personaggi, 
     * o quelli di una determinata categoria
     * 
     * @param {string} category 
     * @param {string} categoryName 
     */
    async loadCharactersByCategory(category, categoryName) {
        try {
            const response = await fetch(`/personaggi?categoria=${category}`);
            const personaggi = await response.json();
            this.updateCharacterGrid(personaggi);
            this.updateCategoryTitle(categoryName);
        } catch (error) {
            console.error('Errore nel caricamento dei personaggi:', error);
        }
    }

    /**
     * Richiede al database i personaggi che corrispondono
     * alla ricerca dell'utente
     * 
     * @param {string} search valore da cercare
     * @param {string} titleSearch titolo della ricerca
     */
    async loadCharactersByName(search, titleSearch) {
        try {
            const response = await fetch(`/personaggi?nome=${search}`);
            const personaggi = await response.json();
            this.updateCharacterGrid(personaggi);
            this.updateSearchTitle(titleSearch);
        } catch (error) {
            console.error('Errore nel caricamento dei personaggi:', error);
        }
    }

    /**
     * Aggiorna la visualizzazione dei personaggi
     * 
     * @param {Array} personaggi array di oggetti (personaggi)
     */
    updateCharacterGrid(personaggi) {
        const imageGrid = document.getElementById('image-grid');
        imageGrid.innerHTML = '';
    
        if (personaggi && personaggi.length > 0) {
            personaggi.forEach(personaggio => {
                
                const card = makeCard(personaggio, this.isLoggedIn, this.username, false);

                imageGrid.innerHTML += card;
            });
        } else {
            imageGrid.innerHTML = '<p class="text-center">Nessun personaggio disponibile</p>';
        }

        if (!this.isLoggedIn) {
            const cards = imageGrid.querySelectorAll('.card');
            cards.forEach(card => {
                card.addEventListener('click', () => {
                    this.showModal('Fai il login per poter aggiungere un personaggio alla tua squadra.', 'error', false);
                });
            });
        }
    
        // Inizializza i listener per i pulsanti dopo che sono stati aggiunti al DOM
        this.initButtonListeners();
    }

    /**
     * Inizializza gli event listeners sui bottoni
     * di aggiunta alla squadra, modifica e rimozione personaggio dal database
     */
    initButtonListeners() {
        document.getElementById('image-grid').addEventListener('click', async (e) => {
            if (e.target && e.target.classList.contains('btn-add')) {
                this.handleAddToSquad(e);
            }
            if (e.target && e.target.classList.contains('btn-remove')) {
                this.handleRemoveFromDB(e);
            }
            if (e.target && e.target.classList.contains('btn-mod')) {
                const characterId = e.target.getAttribute('data-id');
                try {
                    const response = await fetch(`/personaggi?id=${characterId}`);
                    const character = await response.json();
                    if (character && character.length > 0) {
                        this.showEditCharacterModal(character[0]);
                    } else {
                        this.showModal('Personaggio non trovato.', 'error');
                    }
                } catch (error) {
                    console.error('Errore nel caricamento del personaggio:', error);
                    this.showModal('Errore nel caricamento del personaggio.', 'error');
                }
            }
        });
    }
    
    

    /**
     * Aggiorna il titolo della lista dei personaggi
     * 
     * @param {string} categoryName Nome della categoria
     */
    updateCategoryTitle(categoryName) {
        const categoryTitle = document.getElementById('NomeLista');
        if (categoryName !== 'Tutti') {
            categoryTitle.textContent = `Personaggi di ${categoryName}`;
        } else {
            categoryTitle.textContent = `Album dei Personaggi`;
        }
    }

    /**
     * Aggiorna il titolo della ricerca dei personaggi
     * 
     * @param {string} searchTitle titolo da aggiornare
     */
    updateSearchTitle(searchTitle) {
        const categoryTitle = document.getElementById('NomeLista');
        categoryTitle.textContent = searchTitle;
    }

    /**
     * Gestisce l'evento sul pulsante di aggiunta alla squadra,
     * prende l'id del personaggio e lo inserisce nella squadra dell'utente sul database
     * 
     * @param {event} event l'evento da gestire
     */
    async handleAddToSquad(event) {
        const button = event.target;
        const characterId = button.getAttribute('data-id');
    
        try {
            const response = await fetch('/squadraAPI/add', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ characterId })
            });
    
            if (response.ok) {
                this.showModal('Personaggio aggiunto alla tua squadra!', 'success', false);
                this.loadCharactersByCategory('all', 'Tutti');
            } else {
                const data = await response.json();
                this.showModal(data.error || 'Errore nell\'aggiunta del personaggio alla squadra.', 'error', false);
            }
        } catch (error) {
            console.error('Errore nell\'aggiunta del personaggio:', error);
            this.showModal('Errore nell\'aggiunta del personaggio alla squadra.', 'error');
        }
    }
    
    /**
     * Quando viene ricevuto un evento sul pulsante della rimozione
     * viene preso l'id del personaggio ed eliminato dal database
     * 
     * @param {event} event l'evento da gestire
     */
    async handleRemoveFromDB(event) {
        const button = event.target;
        const characterId = button.getAttribute('data-id');
    
        try {
            const response = await fetch('/personaggi/remove', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ characterId })
            });
    
            const data = await response.json();
    
            if (response.ok) {
                this.showModal('Personaggio rimosso dal DB con successo!', 'success');
            } else {
                this.showModal(data.error || 'Errore nella rimozione del personaggio.', 'error');
            }
        } catch (error) {
            console.error('Errore nella rimozione del personaggio:', error);
            this.showModal('Errore nella rimozione del personaggio.', 'error');
        }
    }


    /**
     * Mostra un modale per l'aggiunta di un personaggio al database
     */
    showCharacterModal() {
        const modalHTML = addModal();
    
        // Inserisco il modale prima della fine del documento e lo mostro
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    
        // Ottengo il modale, il form e l'input del file
        const modalElement = $('#character-modal');
        const form = document.getElementById('character-form');
        const fileInput = document.getElementById('character-image');
    
        // Mostro il modale
        modalElement.modal('show');
    
        // Aggiungo un listener per il salvataggio del personaggio
        document.getElementById('save-character').addEventListener('click', async () => {
            
            const file = fileInput.files[0];
    
            // Controllo se è stato caricato un file e se è un'immagine
            if (file && !file.type.startsWith('image/')) {
                // Imposto un messaggio di errore personalizzato nel campo dell'input file
                fileInput.setCustomValidity('File non supportato, inserire un\'immagine');
                fileInput.reportValidity(); // Mostra il messaggio di errore nel campo
                return;
            } else {
                // Rimuovo l'eventuale messaggio di errore se il file è valido
                fileInput.setCustomValidity('');
            }
    
            // Controllo se il form è valido
            if (form.checkValidity()) {
                // Il form è valido, procedo con l'invio
                const formData = new FormData(form);
    
                try {
                    // Faccio una richiesta di aggiunta al server
                    const response = await fetch('/personaggi/add', {
                        method: 'POST',
                        body: formData
                    });
    
                    if (response.ok) {
                        this.showModal('Personaggio aggiunto al DB con successo!', 'success');
                    } else {
                        const errorData = await response.json();
                        this.showModal(errorData.error || 'Errore durante l\'aggiunta del personaggio.', 'error');
                    }
                } catch (error) {
                    console.error('Errore nell\'aggiunta del personaggio:', error);
                    this.showModal('Errore durante l\'aggiunta del personaggio.', 'error');
                }
    
                // Nascondo il modale
                modalElement.modal('hide');
            } else {
                // Il form non è valido, mostro i messaggi di errore di validazione
                form.reportValidity();
            }
        });
    
        // Aggiungo un evento per rimuovere il modale quando viene nascosto
        modalElement.on('hidden.bs.modal', function () {
            modalElement.remove(); // Rimuovo il modale dal DOM
        });
    }
    


    /**
     * Mostra un modale di modifica e aggiornamento delle modifiche
     * nel database
     * 
     * @param {object} character Il personaggio da modificare
     */
    async showEditCharacterModal(character) {
        // Genera l'HTML del modale con i dati del personaggio
        const modalHTML = modifyModal(character);
        
        // Inserisco il modale prima della fine del documento e lo mostro
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        const modalElement = $('#edit-character-modal'); //ottengo il modale usando JQuery
        
        // Mostro il modale
        modalElement.modal('show');

        // Aggiungo un listener per salvare le modifiche
        document.getElementById('update-character').addEventListener('click', async () => {
            const form = document.getElementById('edit-character-form');

            // Controllo se il form è valido
            if (form.checkValidity()) {
                // Il form è valido, procedo con l'invio
                const formData = {
                    id: character.id,
                    name: document.getElementById('edit-character-name').value,
                    description: document.getElementById('edit-character-description').value,
                    category: document.getElementById('edit-character-category').value,
                    value: document.getElementById('edit-character-value').value
                };

                try {
                    const response = await fetch('/personaggi/modify', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(formData)
                    });

                    if (response.ok) {
                        this.showModal('Personaggio modificato con successo!', 'success');
                        this.loadCharactersByCategory('all', 'Tutti'); // Ricarica la lista dei personaggi
                    } else {
                        const errorData = await response.json();
                        this.showModal(errorData.error || 'Errore durante la modifica del personaggio.', 'error');
                    }
                } catch (error) {
                    console.error('Errore nella modifica del personaggio:', error);
                    this.showModal('Errore durante la modifica del personaggio.', 'error');
                }

                // nascondo il modale
                modalElement.modal('hide');
            } else {
                // Il form non è valido, mostro i messaggi di errore di validazione
                form.reportValidity();
            }
        });

        // Aggiungo un evento per rimuovere il modale dal DOM quando viene chiuso
        modalElement.on('hidden.bs.modal', function () {
            modalElement.remove();
        });
    }


    /**
     * Mostra un messaggio all'interno di un modale 
     * che viene genrato dinamicamente
     * 
     * @param {string} message il messaggio da mostrare a video
     * @param {string} type il tipo del modale (success, error, ...)
     * @param {boolean} [reload=true] indica se la pagina è da ricaricare
     */
    showModal(message, type, reload = true) {
    
        // Crea dinamicamente il markup del modale
        const modalHTML = popUpModal(message,type);
    
        // Aggiungo il markup al body del documento
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    
        // Mostro il modale
        $('#dynamic-modal').modal('show');
    
        // Rimuovo il modale dal DOM dopo la chiusura
        $('#dynamic-modal').on('hidden.bs.modal', () => {
            $('#dynamic-modal').remove();
            // Ricarico la pagina per mostrare la lista dei personaggi aggiornata
            if(reload)
            {
                window.location.reload();
            }
        });
    }
    
}

// Esporto la classe per essere utilizzata da altri file
export default CharacterManager;
