/* ==========================================================================
   XENON CHAT MODULE - THE ORBIS PROJECT
   Zero-Knowledge Session Memory + Privacy Gate (5s) + Silent GPU Warmup
   ========================================================================== */

const XENON_API_URL = "https://xenon-api.theorbisproject-social.workers.dev";
const STORAGE_KEY = "orbis_xenon_session_history";
const WARMUP_KEY = "orbis_xenon_session_warmed";
const NOTICE_KEY = "orbis_xenon_notice_ack";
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

function triggerSilentWarmup() {
    try {
        if (sessionStorage.getItem(WARMUP_KEY)) return;
        sessionStorage.setItem(WARMUP_KEY, "1");

        fetch(XENON_API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ warmup: true })
        }).catch(() => {});
    } catch {}
}

function showPrivacyGateOnce(messagesBox, chatInput, sendBtn) {
    try {
        if (sessionStorage.getItem(NOTICE_KEY)) return;
    } catch {}

    if (document.getElementById("xenon-privacy-gate")) return;

    chatInput.disabled = true;
    sendBtn.disabled = true;

    const gate = document.createElement("div");
    gate.id = "xenon-privacy-gate";
    gate.style.cssText = [
        "background: rgba(2, 6, 16, 0.94)",
        "border: 1px solid rgba(0, 255, 157, 0.45)",
        "border-radius: 12px",
        "padding: 14px",
        "margin-bottom: 6px",
        "box-shadow: 0 0 20px rgba(0, 255, 157, 0.12)",
        "font-size: 0.8rem",
        "line-height: 1.48",
        "color: #e2e8f0"
    ].join(";");

    gate.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; gap:8px;">
            <span style="color:#00ff9d; font-weight:800; letter-spacing:0.6px; font-size:0.75rem;">
                🛡️ NOTA BENE // ZERO-KNOWLEDGE AI
            </span>
            <button id="xenon-gate-close" type="button" disabled style="
                background: rgba(0, 243, 255, 0.08);
                border: 1px solid rgba(0, 243, 255, 0.25);
                color: #94a3b8;
                padding: 3px 9px;
                border-radius: 6px;
                font-size: 0.72rem;
                font-weight: 700;
                cursor: not-allowed;
                transition: all 0.25s ease;
            ">Leggi bene (5s)</button>
        </div>
        <p style="margin:0 0 8px 0; color:#cbd5e1;">
            Stai interagendo con <strong>Xenon</strong>, l'assistente AI dedicato di <em>The Orbis Project</em> su infrastruttura isolata.
        </p>
        <p style="margin:0; color:#94a3b8; font-size:0.76rem;">
            🔐 <strong>Privacy-First:</strong> nessuna conversazione viene registrata, profilata o salvata su database. Alla chiusura di questa scheda la sessione si autodistrugge completamente.
        </p>
    `;

    messagesBox.prepend(gate);
    messagesBox.scrollTop = 0;

    const closeGateBtn = document.getElementById("xenon-gate-close");
    let secondsLeft = 5;

    const timer = setInterval(() => {
        secondsLeft -= 1;
        if (secondsLeft > 0) {
            closeGateBtn.textContent = `Leggi bene (${secondsLeft}s)`;
        } else {
            clearInterval(timer);
            closeGateBtn.disabled = false;
            closeGateBtn.textContent = "✕ CHIUDI E INIZIA";
            closeGateBtn.style.background = "rgba(0, 255, 157, 0.16)";
            closeGateBtn.style.borderColor = "#00ff9d";
            closeGateBtn.style.color = "#00ff9d";
            closeGateBtn.style.cursor = "pointer";
        }
    }, 1000);

    closeGateBtn.addEventListener("click", () => {
        if (closeGateBtn.disabled) return;
        try {
            sessionStorage.setItem(NOTICE_KEY, "1");
        } catch {}
        gate.remove();
        chatInput.disabled = false;
        sendBtn.disabled = false;
        chatInput.focus();
    });
}

window.toggleXenonChat = function (forceOpen) {
    const chatPanel = document.getElementById("xenon-chat-window");
    const messagesBox = document.getElementById("xenon-chat-messages");
    const chatInput = document.getElementById("xenon-chat-input");
    const sendBtn = document.getElementById("xenon-chat-send");
    if (!chatPanel) return;

    const shouldOpen =
        typeof forceOpen === "boolean"
            ? forceOpen
            : chatPanel.classList.contains("xenon-chat-hidden");

    if (shouldOpen) {
        chatPanel.classList.remove("xenon-chat-hidden");
        triggerSilentWarmup();
        if (messagesBox && chatInput && sendBtn) {
            showPrivacyGateOnce(messagesBox, chatInput, sendBtn);
        }
        if (chatInput && !chatInput.disabled) {
            setTimeout(() => chatInput.focus(), 120);
        }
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

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 75000);

        try {
            const response = await fetch(XENON_API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ messages: history.slice(-MAX_HISTORY) }),
                signal: controller.signal
            });

            clearTimeout(timeoutId);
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
            clearTimeout(timeoutId);
            console.error("Errore connessione Xenon:", err);
            typingEl.remove();
            appendBubble(
                "assistant",
                err.name === "AbortError"
                    ? "Il motore neurale sta completando l'avvio iniziale. Premi pure di nuovo Invio tra un paio di secondi!"
                    : "Connessione al motore di Xenon momentaneamente non disponibile. Riprova tra qualche istante oppure scrivi a info@theorbisproject.com."
            );
        } finally {
            chatInput.disabled = false;
            sendBtn.disabled = false;
            chatInput.focus();
        }
    });

    renderInitialOrSaved();
});
