"use strict";

import { makeCard } from "./templates/cardTemplates.js";
import { popUpModal } from "./templates/modalTemplates.js";

/**
 * Classe per la gestione dei personaggi nella squadra, 
 * permette la visualizzazione e la cancellazione degli stessi
 */
class SquadManager {
    constructor() {
        this.isLoggedIn = false;

        document.addEventListener('DOMContentLoaded', async () => {
            await this.checkAuthentication();
            if (this.isLoggedIn) {
                this.loadSquadCharacters();
            } else {
                this.showLoginMessage('Per poter creare una squadra devi prima loggarti.','error','/');
            }
        });
    }

    /**
     * Controlla che un utente sia loggato
     */
    async checkAuthentication() {
        try {
            const response = await fetch('/autenticazione/isLogged');
            const data = await response.json();
            this.isLoggedIn = data.isAuthenticated;
        } catch (error) {
            console.error('Errore nel controllo dell\'autenticazione:', error);
        }
    }

    /**
     * Ottiene i personaggi della squadra di un utente dal DataBase
     * e li mostra a video
     */
    async loadSquadCharacters() {
        try {
            const response = await fetch('/squadraAPI');
            const personaggi = await response.json();
            console.log('Dati dei personaggi ricevuti:', personaggi);
            this.updateCharacterGrid(personaggi);
        } catch (error) {
            console.error('Errore nel caricamento dei personaggi della squadra:', error);
        }
    }

    /**
     * Mostra i personaggi di una squadra a video
     * 
     * @param {array} personaggi personaggi in una squadra
     */
    updateCharacterGrid(personaggi) {
        const imageGrid = document.getElementById('image-grid');
        imageGrid.innerHTML = ''; // Cancella il contenuto precedente
    
        if (personaggi && personaggi.length > 0) {
            let totValue = 0; 
            personaggi.forEach(personaggio => {
                if (personaggio.valore) {
                    totValue += personaggio.valore;
                }
    
                const card = makeCard(personaggio, this.isLoggedIn, null, true);
                imageGrid.innerHTML += card;
            });

            //calcolo valore del team facendo la media dei valori dei personaggi
            const teamValue = totValue / personaggi.length;
            const valueElement = `
                <div class="col-12 mt-4">
                    <h2 class="text-center">Valore squadra: ${teamValue.toFixed(2)}/10</h2>
                </div>
            `;
            imageGrid.innerHTML += valueElement;

            //event listener per i pulsanti di rimozione
            this.addRemoveButtonsEventListeners();
        } else {
            imageGrid.innerHTML = '<p class="text-center">Nessun personaggio nella tua squadra.</p>';
        }
    }

    /**
     * Aggiunge l'event listener per i pulsanti di rimozione
     */
    addRemoveButtonsEventListeners() {
        const removeButtons = document.querySelectorAll('.btn-remove');
        removeButtons.forEach(button => {
            button.addEventListener('click', async (event) => {
                const characterId = event.target.getAttribute('data-id');
                try {
                    const response = await fetch('/squadraAPI/remove', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ characterId })
                    });
                    if (response.ok) {
                        window.location.reload(); // Ricarica la pagina
                    } else {
                        console.error('Errore nella rimozione del personaggio:', await response.text());
                        this.showModal('Errore nella rimozione del personaggio', 'error', '/squadra');
                    }
                } catch (error) {
                    console.error('Errore nella rimozione del personaggio:', error);
                }
            });
        });
    }

    /**
     * Mostra messaggi a video tramite un modale
     * 
     * @param {string} message il messaggio da mostrare
     * @param {string} type il tipo del modale
     * @param {string} location trasporta l'utente alla pagina inserita 
     */
    showModal(message, type, location) {    
        // Creo il div del modale
        const modalHtml = popUpModal(message, type);
    
        // Aggiungo il modale al body del documento
        document.body.insertAdjacentHTML('beforeend', modalHtml);
    
        // Mostra il modale
        $('#dynamic-modal').modal('show');
    
        // Rimuovo il modale dal DOM dopo che è stato chiuso
        $('#dynamic-modal').on('hidden.bs.modal', function () {
            $(this).remove();
            window.location.href= location;
        });
    }

    /**
     * Mostra un messaggio a video tramite un modale,
     * modificando l'html della griglia dei personaggi
     * 
     * @param {string} message il messaggio da mostrare
     * @param {string} type il tipo del modale
     * @param {string} location trasporta l'utente alla pagina inserita 
     */
    showLoginMessage(message, type, location) {
        const imageGrid = document.getElementById('image-grid');
        
        // Mostra il messaggio di login nel `image-grid`
        imageGrid.innerHTML = '<p class="text-center">Devi essere loggato per vedere la tua squadra.</p>';
        this.showModal(message, type, location); 
    }
    
}

export default SquadManager;