/* ==========================================================================
   XENON CHAT MODULE - THE ORBIS PROJECT
   Zero-Knowledge Session Memory (sessionStorage) + Cloudflare/RunPod Bridge
   ========================================================================== */

const XENON_API_URL = "https://xenon-api.theorbisproject-social.workers.dev";
const STORAGE_KEY = "orbis_xenon_session_history";
const MAX_HISTORY = 6;

const DEFAULT_WELCOME = "Ciao umano, sono Xenon, come posso aiutarti?";

function getChatHistory() {
    try {
        const saved = sessionStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : [];
    } catch {
        return [];
    }
}

function saveChatHistory(history) {
    try {
        const trimmed = history.slice(-MAX_HISTORY);
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
    } catch (e) {
        console.warn("SessionStorage non disponibile:", e);
    }
}

function escapeHTML(str) {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function formatMessageHTML(text) {
    const escaped = escapeHTML(text);
    const withLinks = escaped.replace(
        /(https?:\/\/[^\s)]+)/g,
        '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>'
    );
    return withLinks
        .split(/\n{2,}/)
        .map(p => `<p>${p.replace(/\n/g, "<br>")}</p>`)
        .join("");
}

window.toggleXenonChat = function (forceOpen) {
    const chatPanel = document.getElementById("xenon-chat-window");
    const chatInput = document.getElementById("xenon-chat-input");
    if (!chatPanel) return;

    const shouldOpen =
        typeof forceOpen === "boolean"
            ? forceOpen
            : chatPanel.classList.contains("xenon-chat-hidden");

    if (shouldOpen) {
        chatPanel.classList.remove("xenon-chat-hidden");
        setTimeout(() => chatInput && chatInput.focus(), 120);
    } else {
        chatPanel.classList.add("xenon-chat-hidden");
    }
};

document.addEventListener("DOMContentLoaded", () => {
    const chatPanel = document.getElementById("xenon-chat-window");
    const messagesBox = document.getElementById("xenon-chat-messages");
    const chatForm = document.getElementById("xenon-chat-form");
    const chatInput = document.getElementById("xenon-chat-input");
    const sendBtn = document.getElementById("xenon-chat-send");
    const closeBtn = document.getElementById("xenon-chat-close");
    const clearBtn = document.getElementById("xenon-chat-clear");
    const xenonSpeech = document.getElementById("xenon-speech");

    if (!chatPanel || !messagesBox || !chatForm) return;

    function appendBubble(role, text) {
        const bubble = document.createElement("div");
        bubble.className = `xenon-msg ${role === "user" ? "xenon-msg-user" : "xenon-msg-assistant"}`;
        bubble.innerHTML = formatMessageHTML(text);
        messagesBox.appendChild(bubble);
        messagesBox.scrollTop = messagesBox.scrollHeight;
    }

    function renderInitialOrSaved() {
        messagesBox.innerHTML = "";
        const history = getChatHistory();
        if (history.length === 0) {
            appendBubble("assistant", DEFAULT_WELCOME);
        } else {
            history.forEach(msg => appendBubble(msg.role, msg.content));
        }
    }

    if (xenonSpeech) {
        xenonSpeech.addEventListener("click", (e) => {
            e.stopPropagation();
            window.toggleXenonChat(true);
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener("click", () => window.toggleXenonChat(false));
    }

    if (clearBtn) {
        clearBtn.addEventListener("click", () => {
            sessionStorage.removeItem(STORAGE_KEY);
            renderInitialOrSaved();
        });
    }

    chatForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const userText = chatInput.value.trim();
        if (!userText) return;

        chatInput.value = "";
        chatInput.disabled = true;
        sendBtn.disabled = true;

        appendBubble("user", userText);

        const history = getChatHistory();
        history.push({ role: "user", content: userText });

        const typingEl = document.createElement("div");
        typingEl.className = "xenon-typing";
        typingEl.textContent = "Xenon sta avviando il motore neurale...";
        messagesBox.appendChild(typingEl);
        messagesBox.scrollTop = messagesBox.scrollHeight;

        try {
            const response = await fetch(XENON_API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ messages: history.slice(-MAX_HISTORY) })
            });

            const data = await response.json().catch(() => ({}));

            if (!response.ok && !data.reply) {
                throw new Error("Risposta server non valida");
            }

            const reply = data.reply || "Non ho ricevuto una risposta valida. Puoi riprovare?";

            typingEl.remove();
            appendBubble("assistant", reply);

            if (response.ok) {
                history.push({ role: "assistant", content: reply });
                saveChatHistory(history);
            }
        } catch (err) {
            console.error("Errore connessione Xenon:", err);
            typingEl.remove();
            appendBubble(
                "assistant",
                "Connessione al motore di Xenon momentaneamente non disponibile. Riprova tra qualche istante oppure scrivi a info@theorbisproject.com."
            );
        } finally {
            chatInput.disabled = false;
            sendBtn.disabled = false;
            chatInput.focus();
        }
    });

    renderInitialOrSaved();
});
