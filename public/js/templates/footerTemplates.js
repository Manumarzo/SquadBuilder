"use strict";

/**
 * Funzione che aggiunge un footer al documento
 */
function footerMaker()
{
    const footer = `
    <footer class="footer bg-body-tertiary text-center text-lg-start border-top">
        <div class="text-center p-3">
            © 2024 SquadBuilder - Emanuele Marzone 20049568</a>
        </div>
    </footer>`;
    
    document.body.insertAdjacentHTML('beforeend', footer);
}

export {footerMaker};