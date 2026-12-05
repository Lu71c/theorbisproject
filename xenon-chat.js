const XENON_API_URL = "http://localhost:8000/chat"; // Cambia con l'URL del tuo server in produzione
const STORAGE_KEY = "orbis_xenon_session_history";
const MAX_HISTORY = 6; // Ultimi 6 messaggi (3 turni completi User + Xenon)

// Recupera la cronologia dalla sessione del browser
function getChatHistory() {
    try {
        const saved = sessionStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : [];
    } catch {
        return [];
    }
}

// Salva la cronologia aggiornata tagliando i messaggi più vecchi
function saveChatHistory(history) {
    try {
        const trimmed = history.slice(-MAX_HISTORY);
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
    } catch (e) {
        console.warn("Impossibile salvare la sessione chat:", e);
    }
}

// Funzione principale da collegare al pulsante "Invia" / tasto Invio della chat
async function sendMessageToXenon(userText) {
    const cleanText = userText.trim();
    if (!cleanText) return null;

    // 1. Carica la cronologia della sessione e aggiunge il messaggio dell'utente
    const history = getChatHistory();
    history.push({ role: "user", content: cleanText });

    try {
        // 2. Invia gli ultimi messaggi al backend Python
        const response = await fetch(XENON_API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ messages: history.slice(-MAX_HISTORY) })
        });

        if (!response.ok) throw new Error("Errore server Xenon");

        const data = await response.json();
        const xenonReply = data.reply;

        // 3. Salva anche la risposta di Xenon in sessionStorage
        history.push({ role: "assistant", content: xenonReply });
        saveChatHistory(history);

        return xenonReply;
    } catch (error) {
        console.error("Errore chat Xenon:", error);
        return "Si è verificato un problema temporaneo di connessione. Puoi riprovare tra un istante oppure scrivere direttamente a info@theorbisproject.com.";
    }
}

// Opzionale: funzione da chiamare al caricamento della pagina (DOMContentLoaded)
// per ridisegnare nella finestra chat i messaggi precedenti se l'utente ha ricaricato la pagina
function restoreChatUI(renderBubbleCallback) {
    const history = getChatHistory();
    history.forEach(msg => {
        renderBubbleCallback(msg.role, msg.content);
    });
}
