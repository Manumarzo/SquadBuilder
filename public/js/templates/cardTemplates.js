"use strict";

/**
 * Template per creare le card in cui sono visualizzati i personaggi con le loro caratteristiche e immagini
 * 
 * @param {Object} personaggio Il personaggio da visualizzare
 * @param {Boolean} isLoggedIn Indica se un utente è loggato o meno
 * @param {String} username Nome dell'utente
 * @param {Boolean} squad Indica se la carta serve per la visualizzazione della squadra o meno
 * @returns L'html della card contenente i dati del personaggio
 */
function makeCard(personaggio,isLoggedIn, username, squad)
{
                const addButtonHtml = isLoggedIn 
                    ? `<button class="btn btn-success mb-2 float-left btn-add" data-id="${personaggio.id}">+</button>` 
                    : '';
                
                const removeButtonHtml = isLoggedIn && username === 'Admin'
                    ? `<button class="btn btn-danger float-right mb-2 me-2 btn-remove" data-id="${personaggio.id}">Rimuovi dal DB</button>` 
                    : '';
                
                const modifyButtonHtml = isLoggedIn && username === 'Admin'
                    ? `<button class="btn btn-warning float-right mb-2 me-2 btn-mod mr-2" data-id="${personaggio.id}">Modifica</button>` 
                    : '';

                const removeSquadBtn = isLoggedIn 
                    ? `<div> <button class="btn btn-danger float-right btn-sm btn-remove" data-id="${personaggio.id}">x</button></div>`
                    : '';
                
                let card = '';
                if(squad)
                {
                    card = `
                    <div class="col-md-4 mb-4">
                        <div class="card">
                            <div class="card-body">
                                <div class="d-flex justify-content-between align-items-center">
                                    <div>
                                        <img src="${personaggio.src}" class="card-img-top" alt="${personaggio.nome}" style="max-width: 100%; height: auto;">
                                    </div>
                                </div>
                                <h5 class="card-title mt-3">${personaggio.nome}</h5>
                                <h6 class="card-subtitle mb-2 text-muted">${personaggio.categoria}</h6>
                                <p class="card-text">${personaggio.descrizione}</p>
                                ${removeSquadBtn}
                            </div>
                            
                        </div>
                    </div>
                `;
                }else{
                    card = `
                    <div class="col-md-4 mb-4">
                        <div class="card">
                            <img src="${personaggio.src}" class="card-img-top" alt="${personaggio.nome}">
                            <div class="card-body">
                                <h5 class="card-title">${personaggio.nome}</h5>
                                <h6 class="card-subtitle mb-2 text-muted">${personaggio.categoria}</h6>
                                <p class="card-text">${personaggio.descrizione}</p>
                                ${removeButtonHtml}
                                ${modifyButtonHtml}
                                ${addButtonHtml}
                            </div>
                        </div>
                    </div>
                `;
                }

                return card;
}

export {makeCard};