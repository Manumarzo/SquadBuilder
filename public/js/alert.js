"use strict";

/**
 * Funzione che nasconde dopo un tempo determinato un alert che è stato visualizzato
 * 
 * @param {number} duration la durata dell'alert prima che scompaia
 */
export function initAlertHider(duration) {
    // Funzione per nascondere l'alert
    function hideAlert(alertId) {
        const alert = document.getElementById(alertId);
        if (alert) {
            setTimeout(() => {
                alert.classList.add('fade-out');
                setTimeout(() => alert.remove(), 500); // Dopo 500ms (il tempo dell'animazione di fade-out)
            }, duration);
        }
    }

    // Nascondo specifici alert
    hideAlert('error-alert');
    hideAlert('success-alert');
}
