"use strict";

/**
 * Genera l'html del modale d'aggiunta di un personaggio
 * 
 * @returns l'html del modale con il form d'aggiunta di un personaggio
 */
function addModal(){
    return `
            <div class="modal fade" id="character-modal" tabindex="-1" role="dialog" aria-labelledby="modalLabel" aria-hidden="true">
                <div class="modal-dialog" role="document">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title" id="modalLabel">Aggiungi Nuovo Personaggio</h5>
                            <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                                <span aria-hidden="true">&times;</span>
                            </button>
                        </div>
                        <div class="modal-body">
                            <form id="character-form" enctype="multipart/form-data">
                                <div class="form-group">
                                    <label for="character-name">Nome</label>
                                    <input type="text" class="form-control" id="character-name" name="name" required>
                                </div>
                                <div class="form-group">
                                    <label for="character-description">Descrizione</label>
                                    <textarea class="form-control" id="character-description" name="description" required></textarea>
                                </div>
                                <div class="form-group">
                                    <label for="character-category">Categoria</label>
                                    <select class="form-control" id="character-category" name="category" required>
                                        <option value="attacco">Attacco</option>
                                        <option value="supporto">Supporto</option>
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label for="character-value">Valore (1-10)</label>
                                    <input type="number" class="form-control" id="character-value" name="value" min="1" max="10" required>
                                </div>
                                <div class="form-group">
                                    <label for="character-image">Immagine</label>
                                    <input type="file" class="form-control-file" id="character-image" name="character-image" accept="image/*" required>
                                </div>
                            </form>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-dismiss="modal">Chiudi</button>
                            <button type="submit" class="btn btn-primary" id="save-character">Salva Personaggio</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
}

/**
 * Genera l'html del modale per la modifica di un personaggio
 * 
 * @param {object} character il personaggio da modificare
 * @returns l'htm del modale di modifica di un personaggio
 */
function modifyModal(character)
{
    return `
            <div class="modal fade" id="edit-character-modal" tabindex="-1" role="dialog" aria-labelledby="modalLabel" aria-hidden="true">
                <div class="modal-dialog" role="document">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title" id="modalLabel">Modifica Personaggio</h5>
                            <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                                <span aria-hidden="true">&times;</span>
                            </button>
                        </div>
                        <div class="modal-body">
                            <form id="edit-character-form">
                                <div class="form-group">
                                    <label for="edit-character-name">Nome</label>
                                    <input type="text" class="form-control" id="edit-character-name" name="name" value="${character.nome}" required>
                                </div>
                                <div class="form-group">
                                    <label for="edit-character-description">Descrizione</label>
                                    <textarea class="form-control" id="edit-character-description" name="description" required>${character.descrizione}</textarea>
                                </div>
                                <div class="form-group">
                                    <label for="edit-character-category">Categoria</label>
                                    <select class="form-control" id="edit-character-category" name="category" required>
                                        <option value="attacco" ${character.categoria === 'attacco' ? 'selected' : ''}>Attacco</option>
                                        <option value="supporto" ${character.categoria === 'supporto' ? 'selected' : ''}>Supporto</option>
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label for="edit-character-value">Valore (1-10)</label>
                                    <input type="number" class="form-control" id="edit-character-value" name="value" min="1" max="10" value="${character.valore}" required>
                                </div>
                            </form>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-dismiss="modal">Chiudi</button>
                            <button type="button" class="btn btn-primary" id="update-character">Salva Modifiche</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
}

/**
 * Genera l'html di un modale dinamico per la visualizzazione di messaggi a schermo
 * 
 * @param {string} message il messaggio da visualizzare
 * @param {string} type il tipo del modale (success, error)
 * @returns l'html del modale da visualizzare
 */
function popUpModal(message, type) {
    // Determina il colore del titolo in base al tipo di messaggio
    const titleColor = type === 'success' ? 'text-success' : 'text-danger';
    const titleText = type === 'success' ? 'Successo' : 'Errore';

    // Crea dinamicamente il markup del modale
    return `
        <div class="modal fade" id="dynamic-modal" tabindex="-1" role="dialog" aria-labelledby="modalLabel" aria-hidden="true">
            <div class="modal-dialog" role="document">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title ${titleColor}" id="modalLabel">${titleText}</h5>
                        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                            <span aria-hidden="true">&times;</span>
                        </button>
                    </div>
                    <div class="modal-body">
                        <p>${message}</p>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-dismiss="modal">Chiudi</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}


export{addModal, modifyModal, popUpModal};