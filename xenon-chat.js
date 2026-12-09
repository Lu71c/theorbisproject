/* ==========================================================================
   XENON CHAT MODULE - THE ORBIS PROJECT
   Zero-Knowledge Session Memory + Manual Summon + Live Orbit Countdown
   ========================================================================== */

const XENON_API_URL = "https://xenon-api.theorbisproject-social.workers.dev";
const STORAGE_KEY = "orbis_xenon_session_history";
const WARMUP_KEY = "orbis_xenon_session_warmed";
const LAST_ACTIVE_KEY = "orbis_xenon_last_active";
const NOTICE_KEY = "orbis_xenon_notice_ack";
const MAX_HISTORY = 6;
const IDLE_ORBIT_MS = 120000; /* 2 minuti di inattività prima del rientro in orbita */

const DEFAULT_WELCOME = "Ciao umano, sono Xenon, come posso aiutarti?";

let landingPollTimer = null;
let landingElapsedTimer = null;
let orbitCountdownTimer = null;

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

function markXenonActive() {
    try {
        sessionStorage.setItem(WARMUP_KEY, "1");
        sessionStorage.setItem(LAST_ACTIVE_KEY, String(Date.now()));
    } catch {}
}

function clearXenonOrbitState() {
    try {
        sessionStorage.removeItem(WARMUP_KEY);
        sessionStorage.removeItem(LAST_ACTIVE_KEY);
    } catch {}
}

function getRemainingOrbitMs() {
    try {
        if (!sessionStorage.getItem(WARMUP_KEY)) return 0;
        const lastActive = Number(sessionStorage.getItem(LAST_ACTIVE_KEY) || 0);
        if (!lastActive) return 0;
        const remaining = IDLE_ORBIT_MS - (Date.now() - lastActive);
        return remaining > 0 ? remaining : 0;
    } catch {
        return 0;
    }
}

function isXenonStillOnEarth() {
    return getRemainingOrbitMs() > 0;
}

function formatSecondsMMSS(totalSeconds) {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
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

function stopLandingTimers() {
    if (landingPollTimer) {
        clearInterval(landingPollTimer);
        landingPollTimer = null;
    }
    if (landingElapsedTimer) {
        clearInterval(landingElapsedTimer);
        landingElapsedTimer = null;
    }
}

function stopOrbitCountdown() {
    if (orbitCountdownTimer) {
        clearInterval(orbitCountdownTimer);
        orbitCountdownTimer = null;
    }
}

function normalizeChatHeader(chatPanel) {
    if (!chatPanel) return;
    const headerCandidates = chatPanel.querySelectorAll("div, span, h1, h2, h3, h4, p, small");
    headerCandidates.forEach(el => {
        if (el.children.length > 0) return;
        const txt = (el.textContent || "").trim();
        if (!txt) return;
        if (/xenon/i.test(txt) && (/\/\//.test(txt) || /ai\s*guide/i.test(txt))) {
            el.textContent = "Xenon - AI Guide";
        } else if (/the\s*orbis\s*project/i.test(txt)) {
            el.textContent = "The Orbis Project · Chat AI Zero-Knowledge";
        } else if (txt.includes("//") && el.closest("#xenon-chat-header, .xenon-chat-header")) {
            el.textContent = txt.replace(/\s*\/\/\s*/g, " · ");
        }
    });
}

function playGentleArrivalTone() {
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(587.33, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.18);
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.36);
    } catch {}
}

function removeArrivalToast() {
    const existing = document.getElementById("xenon-arrival-toast");
    if (existing) existing.remove();
}

function showArrivalNotificationToast() {
    removeArrivalToast();
    playGentleArrivalTone();

    const toast = document.createElement("div");
    toast.id = "xenon-arrival-toast";
    toast.setAttribute("role", "button");
    toast.setAttribute("tabindex", "0");
    toast.style.cssText = [
        "position: fixed",
        "right: 22px",
        "bottom: 96px",
        "z-index: 99999",
        "max-width: 310px",
        "background: rgba(2, 6, 16, 0.96)",
        "border: 1px solid #00ff9d",
        "border-radius: 12px",
        "padding: 12px 14px",
        "box-shadow: 0 10px 30px rgba(0, 255, 157, 0.25)",
        "color: #e2e8f0",
        "font-size: 0.80rem",
        "line-height: 1.42",
        "cursor: pointer",
        "transition: opacity 0.3s ease, transform 0.3s ease"
    ].join(";");

    toast.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:4px;">
            <strong style="color:#00ff9d; font-size:0.78rem;">🛸 Xenon è atterrato!</strong>
            <span id="xenon-toast-close" style="color:#94a3b8; font-weight:700; padding:0 4px;">✕</span>
        </div>
        <div style="color:#cbd5e1;">
            Il motore neurale è pronto. <strong>Clicca qui per aprire la chat</strong> prima che riparta tra 2 minuti.
        </div>
    `;

    document.body.appendChild(toast);

    const closeToastBtn = document.getElementById("xenon-toast-close");
    if (closeToastBtn) {
        closeToastBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            removeArrivalToast();
        });
    }

    toast.addEventListener("click", () => {
        removeArrivalToast();
        window.toggleXenonChat(true);
    });
}

function showTemporaryOrbitReminder(messagesBox) {
    if (!messagesBox) return;
    const oldReminder = document.getElementById("xenon-orbit-reminder");
    if (oldReminder) oldReminder.remove();

    const note = document.createElement("div");
    note.id = "xenon-orbit-reminder";
    note.style.cssText = [
        "background: rgba(56, 189, 248, 0.10)",
        "border: 1px solid rgba(56, 189, 248, 0.30)",
        "border-radius: 10px",
        "font-size: 0.74rem",
        "line-height: 1.42",
        "color: #bae6fd",
        "padding: 8px 11px",
        "margin: 6px 0",
        "opacity: 1",
        "transition: opacity 0.6s ease"
    ].join(";");
    note.textContent =
        "🛸 Agenda interstellare: Xenon resta sulla Terra per 2 minuti dopo ogni risposta; oltre quel tempo di attesa, riparte in orbita e dovrai richiamarlo.";

    messagesBox.appendChild(note);
    messagesBox.scrollTop = messagesBox.scrollHeight;

    setTimeout(() => {
        note.style.opacity = "0";
        setTimeout(() => {
            if (note.parentNode) note.remove();
        }, 650);
    }, 9000);
}

function renderLiveOrbitCountdown(messagesBox, chatInput, sendBtn, onExpired) {
    if (!messagesBox) return;
    stopOrbitCountdown();

    const oldTimer = document.getElementById("xenon-orbit-countdown");
    if (oldTimer) oldTimer.remove();

    const remainingInit = getRemainingOrbitMs();
    if (remainingInit <= 0) return;

    const timerBox = document.createElement("div");
    timerBox.id = "xenon-orbit-countdown";
    timerBox.style.cssText = [
        "background: rgba(15, 23, 42, 0.85)",
        "border: 1px solid rgba(0, 255, 157, 0.28)",
        "border-radius: 9px",
        "padding: 7px 10px",
        "margin-top: 6px",
        "font-size: 0.72rem",
        "color: #cbd5e1"
    ].join(";");

    timerBox.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:5px;">
            <span id="xenon-countdown-label">⏱️ Tempo di sosta prima del rientro in orbita:</span>
            <strong id="xenon-countdown-value" style="color:#00ff9d; font-variant-numeric: tabular-nums;">02:00</strong>
        </div>
        <div style="width:100%; height:4px; background:rgba(30, 41, 59, 0.95); border-radius:999px; overflow:hidden;">
            <div id="xenon-countdown-bar" style="width:100%; height:100%; background:#00ff9d; transition:width 0.9s linear, background-color 0.4s ease;"></div>
        </div>
    `;

    messagesBox.appendChild(timerBox);
    messagesBox.scrollTop = messagesBox.scrollHeight;

    function updateTick() {
        const valueEl = document.getElementById("xenon-countdown-value");
        const barEl = document.getElementById("xenon-countdown-bar");
        const labelEl = document.getElementById("xenon-countdown-label");
        if (!valueEl || !barEl || !labelEl) {
            stopOrbitCountdown();
            return;
        }

        const remMs = getRemainingOrbitMs();
        const remSec = Math.ceil(remMs / 1000);
        const pct = Math.max(0, Math.min(100, (remMs / IDLE_ORBIT_MS) * 100));

        if (remMs <= 0) {
            stopOrbitCountdown();
            clearXenonOrbitState();
            valueEl.textContent = "00:00";
            valueEl.style.color = "#f87171";
            barEl.style.width = "0%";
            barEl.style.background = "#f87171";
            labelEl.textContent = "🛸 Xenon è ripartito in orbita.";
            timerBox.style.borderColor = "rgba(248, 113, 113, 0.35)";

            if (chatInput) chatInput.disabled = true;
            if (sendBtn) sendBtn.disabled = true;
            if (typeof onExpired === "function") onExpired();
            return;
        }

        valueEl.textContent = formatSecondsMMSS(remSec);
        barEl.style.width = `${pct}%`;

        if (remSec <= 20) {
            valueEl.style.color = "#f87171";
            barEl.style.background = "#f87171";
            timerBox.style.borderColor = "rgba(248, 113, 113, 0.35)";
        } else if (remSec <= 45) {
            valueEl.style.color = "#fbbf24";
            barEl.style.background = "#fbbf24";
            timerBox.style.borderColor = "rgba(251, 191, 36, 0.35)";
        } else {
            valueEl.style.color = "#00ff9d";
            barEl.style.background = "#00ff9d";
            timerBox.style.borderColor = "rgba(0, 255, 157, 0.28)";
        }
    }

    updateTick();
    orbitCountdownTimer = setInterval(updateTick, 1000);
}

function showSummonGate(messagesBox, chatInput, sendBtn, onXenonLanded) {
    if (!messagesBox || document.getElementById("xenon-summon-card")) return;

    if (chatInput) chatInput.disabled = true;
    if (sendBtn) sendBtn.disabled = true;

    let alreadyAck = false;
    try {
        alreadyAck = sessionStorage.getItem(NOTICE_KEY) === "1";
    } catch {}

    const card = document.createElement("div");
    card.id = "xenon-summon-card";
    card.style.cssText = [
        "background: rgba(2, 6, 16, 0.95)",
        "border: 1px solid rgba(0, 255, 157, 0.45)",
        "border-radius: 12px",
        "padding: 15px",
        "margin-top: 8px",
        "margin-bottom: 8px",
        "box-shadow: 0 0 22px rgba(0, 255, 157, 0.14)",
        "font-size: 0.80rem",
        "line-height: 1.5",
        "color: #e2e8f0"
    ].join(";");

    card.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; gap:8px;">
            <span id="xenon-card-badge" style="color:#00ff9d; font-weight:800; letter-spacing:0.5px; font-size:0.74rem;">
                🛡️ ZERO-KNOWLEDGE AI - PRIVACY-FIRST
            </span>
        </div>
        <p id="xenon-card-desc" style="margin:0 0 8px 0; color:#cbd5e1;">
            Stai per attivare <strong>Xenon</strong>, l'assistente AI dedicato di <em>The Orbis Project</em> su GPU isolata on-demand.
        </p>
        <p id="xenon-card-sub" style="margin:0 0 12px 0; color:#94a3b8; font-size:0.76rem;">
            🔐 Nessuna conversazione viene salvata su database: alla chiusura di questa scheda la sessione si autodistrugge.
        </p>
        <button id="xenon-summon-btn" type="button" ${alreadyAck ? "" : "disabled"} style="
            width: 100%;
            background: ${alreadyAck ? "rgba(0, 255, 157, 0.18)" : "rgba(0, 243, 255, 0.08)"};
            border: 1px solid ${alreadyAck ? "#00ff9d" : "rgba(0, 243, 255, 0.25)"};
            color: ${alreadyAck ? "#00ff9d" : "#94a3b8"};
            padding: 9px 12px;
            border-radius: 8px;
            font-size: 0.78rem;
            font-weight: 800;
            letter-spacing: 0.4px;
            cursor: ${alreadyAck ? "pointer" : "not-allowed"};
            transition: all 0.25s ease;
        ">${alreadyAck ? "🚀 CHIAMA XENON" : "Leggi l'informativa (5s)"}</button>
        <div id="xenon-landing-status" style="display:none; margin-top:10px; padding-top:10px; border-top:1px solid rgba(0, 243, 255, 0.2);">
            <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.74rem; color:#38bdf8; font-weight:700; margin-bottom:6px;">
                <span id="xenon-telemetry-text">📡 Aggancio orbita bassa in corso...</span>
                <span id="xenon-telemetry-timer">0s</span>
            </div>
            <div style="width:100%; height:5px; background:rgba(15, 23, 42, 0.9); border-radius:999px; overflow:hidden;">
                <div id="xenon-telemetry-bar" style="width:18%; height:100%; background:linear-gradient(90deg, #00f3ff, #00ff9d); transition:width 0.8s ease;"></div>
            </div>
        </div>
    `;

    messagesBox.appendChild(card);
    messagesBox.scrollTop = messagesBox.scrollHeight;

    const summonBtn = document.getElementById("xenon-summon-btn");
    const badgeEl = document.getElementById("xenon-card-badge");
    const descEl = document.getElementById("xenon-card-desc");
    const subEl = document.getElementById("xenon-card-sub");
    const statusBox = document.getElementById("xenon-landing-status");
    const telemetryText = document.getElementById("xenon-telemetry-text");
    const telemetryTimer = document.getElementById("xenon-telemetry-timer");
    const telemetryBar = document.getElementById("xenon-telemetry-bar");

    if (!alreadyAck) {
        let secondsLeft = 5;
        const readTimer = setInterval(() => {
            secondsLeft -= 1;
            if (secondsLeft > 0) {
                summonBtn.textContent = `Leggi l'informativa (${secondsLeft}s)`;
            } else {
                clearInterval(readTimer);
                summonBtn.disabled = false;
                summonBtn.textContent = "🚀 CHIAMA XENON";
                summonBtn.style.background = "rgba(0, 255, 157, 0.18)";
                summonBtn.style.borderColor = "#00ff9d";
                summonBtn.style.color = "#00ff9d";
                summonBtn.style.cursor = "pointer";
            }
        }, 1000);
    }

    function completeLanding() {
        stopLandingTimers();
        markXenonActive();
        card.remove();

        if (chatInput) chatInput.disabled = false;
        if (sendBtn) sendBtn.disabled = false;

        if (typeof onXenonLanded === "function") {
            onXenonLanded();
        }

        showTemporaryOrbitReminder(messagesBox);
        renderLiveOrbitCountdown(messagesBox, chatInput, sendBtn, () => {
            showSummonGate(messagesBox, chatInput, sendBtn, null);
        });

        const chatPanel = document.getElementById("xenon-chat-window");
        const isChatHidden = chatPanel && chatPanel.classList.contains("xenon-chat-hidden");
        if (isChatHidden) {
            showArrivalNotificationToast();
        } else if (chatInput) {
            chatInput.focus();
        }
    }

    summonBtn.addEventListener("click", async () => {
        if (summonBtn.disabled) return;

        try {
            sessionStorage.setItem(NOTICE_KEY, "1");
        } catch {}

        summonBtn.disabled = true;
        summonBtn.style.cursor = "wait";
        summonBtn.style.background = "rgba(56, 189, 248, 0.14)";
        summonBtn.style.borderColor = "#38bdf8";
        summonBtn.style.color = "#38bdf8";
        summonBtn.textContent = "🛸 RIENTRO DALL'ORBITA IN CORSO...";

        badgeEl.textContent = "🛸 TELEMETRIA ORBITALE - XENON IN ARRIVO";
        badgeEl.style.color = "#38bdf8";
        descEl.innerHTML =
            "<strong>Xenon sta scendendo sulla Terra!</strong> Se il motore neurale è già caldo atterrerà all'istante, altrimenti a freddo richiede fino a circa 2 minuti per l'accensione della GPU.";
        subEl.innerHTML =
            "✨ <em>Intanto esplora pure gli altri servizi nella pagina: ti avviseremo appena tocca terra e la chat si sbloccherà da sola.</em>";
        statusBox.style.display = "block";

        const startedAt = Date.now();
        stopLandingTimers();

        landingElapsedTimer = setInterval(() => {
            const elapsedSec = Math.floor((Date.now() - startedAt) / 1000);
            telemetryTimer.textContent = `${elapsedSec}s`;
            const pct = Math.min(94, 15 + Math.round((elapsedSec / 115) * 79));
            telemetryBar.style.width = `${pct}%`;

            if (elapsedSec < 25) {
                telemetryText.textContent = "📡 Inizializzazione GPU cloud in corso...";
            } else if (elapsedSec < 75) {
                telemetryText.textContent = "🔥 Caricamento modello AI in memoria video...";
            } else {
                telemetryText.textContent = "🛬 Calibrazione finale e atterraggio...";
            }
        }, 1000);

        let currentJobId = null;

        async function requestWarmupJob() {
            try {
                const warmupRes = await fetch(XENON_API_URL, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ warmup: true })
                });
                if (warmupRes.ok) {
                    const warmupData = await warmupRes.json().catch(() => ({}));
                    currentJobId = warmupData.jobId || null;
                }
            } catch {}
        }

        await requestWarmupJob();

        async function checkGpuReady() {
            const elapsedSec = Math.floor((Date.now() - startedAt) / 1000);
            try {
                const res = await fetch(XENON_API_URL, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ status_check: true, jobId: currentJobId })
                });

                if (res.ok) {
                    const data = await res.json().catch(() => ({}));
                    if (data.ready === true) {
                        telemetryBar.style.width = "100%";
                        completeLanding();
                        return;
                    }
                    if (data.failed === true) {
                        await requestWarmupJob();
                    }
                }
            } catch {}

            if (elapsedSec >= 210) {
                completeLanding();
            }
        }

        await checkGpuReady();
        if (document.getElementById("xenon-summon-card")) {
            landingPollTimer = setInterval(checkGpuReady, 4000);
        }
    });
}

window.toggleXenonChat = function (forceOpen) {
    const chatPanel = document.getElementById("xenon-chat-window");
    const messagesBox = document.getElementById("xenon-chat-messages");
    const chatInput = document.getElementById("xenon-chat-input");
    const sendBtn = document.getElementById("xenon-chat-send");
    if (!chatPanel) return;

    normalizeChatHeader(chatPanel);

    const shouldOpen =
        typeof forceOpen === "boolean"
            ? forceOpen
            : chatPanel.classList.contains("xenon-chat-hidden");

    if (shouldOpen) {
        removeArrivalToast();
        chatPanel.classList.remove("xenon-chat-hidden");

        if (messagesBox && chatInput && sendBtn) {
            if (isXenonStillOnEarth()) {
                chatInput.disabled = false;
                sendBtn.disabled = false;
                if (!document.getElementById("xenon-orbit-countdown")) {
                    renderLiveOrbitCountdown(messagesBox, chatInput, sendBtn, () => {
                        showSummonGate(messagesBox, chatInput, sendBtn, null);
                    });
                }
                setTimeout(() => chatInput.focus(), 120);
            } else {
                stopOrbitCountdown();
                const oldTimer = document.getElementById("xenon-orbit-countdown");
                if (oldTimer) oldTimer.remove();

                showSummonGate(messagesBox, chatInput, sendBtn, () => {
                    if (getChatHistory().length === 0 && !messagesBox.querySelector(".xenon-msg")) {
                        const bubble = document.createElement("div");
                        bubble.className = "xenon-msg xenon-msg-assistant";
                        bubble.innerHTML = formatMessageHTML(DEFAULT_WELCOME);
                        messagesBox.appendChild(bubble);
                    }
                });
            }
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

    normalizeChatHeader(chatPanel);

    function appendBubble(role, text) {
        const bubble = document.createElement("div");
        bubble.className = `xenon-msg ${role === "user" ? "xenon-msg-user" : "xenon-msg-assistant"}`;
        bubble.innerHTML = formatMessageHTML(text);
        messagesBox.appendChild(bubble);
        messagesBox.scrollTop = messagesBox.scrollHeight;
    }

    function renderSavedHistoryOnly() {
        messagesBox.innerHTML = "";
        const history = getChatHistory();
        history.forEach(msg => appendBubble(msg.role, msg.content));

        if (isXenonStillOnEarth()) {
            chatInput.disabled = false;
            sendBtn.disabled = false;
            renderLiveOrbitCountdown(messagesBox, chatInput, sendBtn, () => {
                showSummonGate(messagesBox, chatInput, sendBtn, null);
            });
        } else {
            chatInput.disabled = true;
            sendBtn.disabled = true;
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
            stopLandingTimers();
            stopOrbitCountdown();
            sessionStorage.removeItem(STORAGE_KEY);
            messagesBox.innerHTML = "";

            if (isXenonStillOnEarth()) {
                appendBubble("assistant", DEFAULT_WELCOME);
                renderLiveOrbitCountdown(messagesBox, chatInput, sendBtn, () => {
                    showSummonGate(messagesBox, chatInput, sendBtn, null);
                });
            } else {
                showSummonGate(messagesBox, chatInput, sendBtn, () => {
                    appendBubble("assistant", DEFAULT_WELCOME);
                });
            }
        });
    }

    chatForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const userText = chatInput.value.trim();
        if (!userText) return;

        if (!isXenonStillOnEarth()) {
            stopOrbitCountdown();
            showSummonGate(messagesBox, chatInput, sendBtn, null);
            return;
        }

        const oldTimer = document.getElementById("xenon-orbit-countdown");
        if (oldTimer) oldTimer.remove();

        chatInput.value = "";
        chatInput.disabled = true;
        sendBtn.disabled = true;

        appendBubble("user", userText);

        const history = getChatHistory();
        history.push({ role: "user", content: userText });

        const typingEl = document.createElement("div");
        typingEl.className = "xenon-typing";
        typingEl.textContent = "Xenon sta elaborando la risposta...";
        messagesBox.appendChild(typingEl);
        messagesBox.scrollTop = messagesBox.scrollHeight;

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 95000);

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
                markXenonActive();
                history.push({ role: "assistant", content: reply });
                saveChatHistory(history);
                renderLiveOrbitCountdown(messagesBox, chatInput, sendBtn, () => {
                    showSummonGate(messagesBox, chatInput, sendBtn, null);
                });
            }
        } catch (err) {
            clearTimeout(timeoutId);
            console.error("Errore connessione Xenon:", err);
            typingEl.remove();
            appendBubble(
                "assistant",
                err.name === "AbortError"
                    ? "Il motore neurale sta completando l'elaborazione. Premi pure di nuovo Invio tra un paio di secondi!"
                    : "Connessione al motore di Xenon momentaneamente non disponibile. Riprova tra qualche istante oppure scrivi a info@theorbisproject.com."
            );
        } finally {
            if (!document.getElementById("xenon-summon-card")) {
                chatInput.disabled = false;
                sendBtn.disabled = false;
                chatInput.focus();
            }
        }
    });

    renderSavedHistoryOnly();
});/* ==========================================================================
   XENON CHAT MODULE - THE ORBIS PROJECT
   Zero-Knowledge Session Memory + Manual Summon + Live Orbit Countdown
   ========================================================================== */

const XENON_API_URL = "https://xenon-api.theorbisproject-social.workers.dev";
const STORAGE_KEY = "orbis_xenon_session_history";
const WARMUP_KEY = "orbis_xenon_session_warmed";
const LAST_ACTIVE_KEY = "orbis_xenon_last_active";
const NOTICE_KEY = "orbis_xenon_notice_ack";
const MAX_HISTORY = 6;
const IDLE_ORBIT_MS = 120000; /* 2 minuti di inattività prima del rientro in orbita */

const DEFAULT_WELCOME = "Ciao umano, sono Xenon, come posso aiutarti?";

let landingPollTimer = null;
let landingElapsedTimer = null;
let orbitCountdownTimer = null;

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

function markXenonActive() {
    try {
        sessionStorage.setItem(WARMUP_KEY, "1");
        sessionStorage.setItem(LAST_ACTIVE_KEY, String(Date.now()));
    } catch {}
}

function clearXenonOrbitState() {
    try {
        sessionStorage.removeItem(WARMUP_KEY);
        sessionStorage.removeItem(LAST_ACTIVE_KEY);
    } catch {}
}

function getRemainingOrbitMs() {
    try {
        if (!sessionStorage.getItem(WARMUP_KEY)) return 0;
        const lastActive = Number(sessionStorage.getItem(LAST_ACTIVE_KEY) || 0);
        if (!lastActive) return 0;
        const remaining = IDLE_ORBIT_MS - (Date.now() - lastActive);
        return remaining > 0 ? remaining : 0;
    } catch {
        return 0;
    }
}

function isXenonStillOnEarth() {
    return getRemainingOrbitMs() > 0;
}

function formatSecondsMMSS(totalSeconds) {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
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

function stopLandingTimers() {
    if (landingPollTimer) {
        clearInterval(landingPollTimer);
        landingPollTimer = null;
    }
    if (landingElapsedTimer) {
        clearInterval(landingElapsedTimer);
        landingElapsedTimer = null;
    }
}

function stopOrbitCountdown() {
    if (orbitCountdownTimer) {
        clearInterval(orbitCountdownTimer);
        orbitCountdownTimer = null;
    }
}

function normalizeChatHeader(chatPanel) {
    if (!chatPanel) return;
    const headerCandidates = chatPanel.querySelectorAll("div, span, h1, h2, h3, h4, p, small");
    headerCandidates.forEach(el => {
        if (el.children.length > 0) return;
        const txt = (el.textContent || "").trim();
        if (!txt) return;
        if (/xenon/i.test(txt) && (/\/\//.test(txt) || /ai\s*guide/i.test(txt))) {
            el.textContent = "Xenon - AI Guide";
        } else if (/the\s*orbis\s*project/i.test(txt)) {
            el.textContent = "The Orbis Project · Chat AI Zero-Knowledge";
        } else if (txt.includes("//") && el.closest("#xenon-chat-header, .xenon-chat-header")) {
            el.textContent = txt.replace(/\s*\/\/\s*/g, " · ");
        }
    });
}

function playGentleArrivalTone() {
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(587.33, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.18);
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.36);
    } catch {}
}

function removeArrivalToast() {
    const existing = document.getElementById("xenon-arrival-toast");
    if (existing) existing.remove();
}

function showArrivalNotificationToast() {
    removeArrivalToast();
    playGentleArrivalTone();

    const toast = document.createElement("div");
    toast.id = "xenon-arrival-toast";
    toast.setAttribute("role", "button");
    toast.setAttribute("tabindex", "0");
    toast.style.cssText = [
        "position: fixed",
        "right: 22px",
        "bottom: 96px",
        "z-index: 99999",
        "max-width: 310px",
        "background: rgba(2, 6, 16, 0.96)",
        "border: 1px solid #00ff9d",
        "border-radius: 12px",
        "padding: 12px 14px",
        "box-shadow: 0 10px 30px rgba(0, 255, 157, 0.25)",
        "color: #e2e8f0",
        "font-size: 0.80rem",
        "line-height: 1.42",
        "cursor: pointer",
        "transition: opacity 0.3s ease, transform 0.3s ease"
    ].join(";");

    toast.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:4px;">
            <strong style="color:#00ff9d; font-size:0.78rem;">🛸 Xenon è atterrato!</strong>
            <span id="xenon-toast-close" style="color:#94a3b8; font-weight:700; padding:0 4px;">✕</span>
        </div>
        <div style="color:#cbd5e1;">
            Il motore neurale è pronto. <strong>Clicca qui per aprire la chat</strong> prima che riparta tra 2 minuti.
        </div>
    `;

    document.body.appendChild(toast);

    const closeToastBtn = document.getElementById("xenon-toast-close");
    if (closeToastBtn) {
        closeToastBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            removeArrivalToast();
        });
    }

    toast.addEventListener("click", () => {
        removeArrivalToast();
        window.toggleXenonChat(true);
    });
}

function showTemporaryOrbitReminder(messagesBox) {
    if (!messagesBox) return;
    const oldReminder = document.getElementById("xenon-orbit-reminder");
    if (oldReminder) oldReminder.remove();

    const note = document.createElement("div");
    note.id = "xenon-orbit-reminder";
    note.style.cssText = [
        "background: rgba(56, 189, 248, 0.10)",
        "border: 1px solid rgba(56, 189, 248, 0.30)",
        "border-radius: 10px",
        "font-size: 0.74rem",
        "line-height: 1.42",
        "color: #bae6fd",
        "padding: 8px 11px",
        "margin: 6px 0",
        "opacity: 1",
        "transition: opacity 0.6s ease"
    ].join(";");
    note.textContent =
        "🛸 Agenda interstellare: Xenon resta sulla Terra per 2 minuti dopo ogni risposta; oltre quel tempo di attesa, riparte in orbita e dovrai richiamarlo.";

    messagesBox.appendChild(note);
    messagesBox.scrollTop = messagesBox.scrollHeight;

    setTimeout(() => {
        note.style.opacity = "0";
        setTimeout(() => {
            if (note.parentNode) note.remove();
        }, 650);
    }, 9000);
}

function renderLiveOrbitCountdown(messagesBox, chatInput, sendBtn, onExpired) {
    if (!messagesBox) return;
    stopOrbitCountdown();

    const oldTimer = document.getElementById("xenon-orbit-countdown");
    if (oldTimer) oldTimer.remove();

    const remainingInit = getRemainingOrbitMs();
    if (remainingInit <= 0) return;

    const timerBox = document.createElement("div");
    timerBox.id = "xenon-orbit-countdown";
    timerBox.style.cssText = [
        "background: rgba(15, 23, 42, 0.85)",
        "border: 1px solid rgba(0, 255, 157, 0.28)",
        "border-radius: 9px",
        "padding: 7px 10px",
        "margin-top: 6px",
        "font-size: 0.72rem",
        "color: #cbd5e1"
    ].join(";");

    timerBox.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:5px;">
            <span id="xenon-countdown-label">⏱️ Tempo di sosta prima del rientro in orbita:</span>
            <strong id="xenon-countdown-value" style="color:#00ff9d; font-variant-numeric: tabular-nums;">02:00</strong>
        </div>
        <div style="width:100%; height:4px; background:rgba(30, 41, 59, 0.95); border-radius:999px; overflow:hidden;">
            <div id="xenon-countdown-bar" style="width:100%; height:100%; background:#00ff9d; transition:width 0.9s linear, background-color 0.4s ease;"></div>
        </div>
    `;

    messagesBox.appendChild(timerBox);
    messagesBox.scrollTop = messagesBox.scrollHeight;

    function updateTick() {
        const valueEl = document.getElementById("xenon-countdown-value");
        const barEl = document.getElementById("xenon-countdown-bar");
        const labelEl = document.getElementById("xenon-countdown-label");
        if (!valueEl || !barEl || !labelEl) {
            stopOrbitCountdown();
            return;
        }

        const remMs = getRemainingOrbitMs();
        const remSec = Math.ceil(remMs / 1000);
        const pct = Math.max(0, Math.min(100, (remMs / IDLE_ORBIT_MS) * 100));

        if (remMs <= 0) {
            stopOrbitCountdown();
            clearXenonOrbitState();
            valueEl.textContent = "00:00";
            valueEl.style.color = "#f87171";
            barEl.style.width = "0%";
            barEl.style.background = "#f87171";
            labelEl.textContent = "🛸 Xenon è ripartito in orbita.";
            timerBox.style.borderColor = "rgba(248, 113, 113, 0.35)";

            if (chatInput) chatInput.disabled = true;
            if (sendBtn) sendBtn.disabled = true;
            if (typeof onExpired === "function") onExpired();
            return;
        }

        valueEl.textContent = formatSecondsMMSS(remSec);
        barEl.style.width = `${pct}%`;

        if (remSec <= 20) {
            valueEl.style.color = "#f87171";
            barEl.style.background = "#f87171";
            timerBox.style.borderColor = "rgba(248, 113, 113, 0.35)";
        } else if (remSec <= 45) {
            valueEl.style.color = "#fbbf24";
            barEl.style.background = "#fbbf24";
            timerBox.style.borderColor = "rgba(251, 191, 36, 0.35)";
        } else {
            valueEl.style.color = "#00ff9d";
            barEl.style.background = "#00ff9d";
            timerBox.style.borderColor = "rgba(0, 255, 157, 0.28)";
        }
    }

    updateTick();
    orbitCountdownTimer = setInterval(updateTick, 1000);
}

function showSummonGate(messagesBox, chatInput, sendBtn, onXenonLanded) {
    if (!messagesBox || document.getElementById("xenon-summon-card")) return;

    if (chatInput) chatInput.disabled = true;
    if (sendBtn) sendBtn.disabled = true;

    let alreadyAck = false;
    try {
        alreadyAck = sessionStorage.getItem(NOTICE_KEY) === "1";
    } catch {}

    const card = document.createElement("div");
    card.id = "xenon-summon-card";
    card.style.cssText = [
        "background: rgba(2, 6, 16, 0.95)",
        "border: 1px solid rgba(0, 255, 157, 0.45)",
        "border-radius: 12px",
        "padding: 15px",
        "margin-top: 8px",
        "margin-bottom: 8px",
        "box-shadow: 0 0 22px rgba(0, 255, 157, 0.14)",
        "font-size: 0.80rem",
        "line-height: 1.5",
        "color: #e2e8f0"
    ].join(";");

    card.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; gap:8px;">
            <span id="xenon-card-badge" style="color:#00ff9d; font-weight:800; letter-spacing:0.5px; font-size:0.74rem;">
                🛡️ ZERO-KNOWLEDGE AI - PRIVACY-FIRST
            </span>
        </div>
        <p id="xenon-card-desc" style="margin:0 0 8px 0; color:#cbd5e1;">
            Stai per attivare <strong>Xenon</strong>, l'assistente AI dedicato di <em>The Orbis Project</em> su GPU isolata on-demand.
        </p>
        <p id="xenon-card-sub" style="margin:0 0 12px 0; color:#94a3b8; font-size:0.76rem;">
            🔐 Nessuna conversazione viene salvata su database: alla chiusura di questa scheda la sessione si autodistrugge.
        </p>
        <button id="xenon-summon-btn" type="button" ${alreadyAck ? "" : "disabled"} style="
            width: 100%;
            background: ${alreadyAck ? "rgba(0, 255, 157, 0.18)" : "rgba(0, 243, 255, 0.08)"};
            border: 1px solid ${alreadyAck ? "#00ff9d" : "rgba(0, 243, 255, 0.25)"};
            color: ${alreadyAck ? "#00ff9d" : "#94a3b8"};
            padding: 9px 12px;
            border-radius: 8px;
            font-size: 0.78rem;
            font-weight: 800;
            letter-spacing: 0.4px;
            cursor: ${alreadyAck ? "pointer" : "not-allowed"};
            transition: all 0.25s ease;
        ">${alreadyAck ? "🚀 CHIAMA XENON" : "Leggi l'informativa (5s)"}</button>
        <div id="xenon-landing-status" style="display:none; margin-top:10px; padding-top:10px; border-top:1px solid rgba(0, 243, 255, 0.2);">
            <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.74rem; color:#38bdf8; font-weight:700; margin-bottom:6px;">
                <span id="xenon-telemetry-text">📡 Aggancio orbita bassa in corso...</span>
                <span id="xenon-telemetry-timer">0s</span>
            </div>
            <div style="width:100%; height:5px; background:rgba(15, 23, 42, 0.9); border-radius:999px; overflow:hidden;">
                <div id="xenon-telemetry-bar" style="width:18%; height:100%; background:linear-gradient(90deg, #00f3ff, #00ff9d); transition:width 0.8s ease;"></div>
            </div>
        </div>
    `;

    messagesBox.appendChild(card);
    messagesBox.scrollTop = messagesBox.scrollHeight;

    const summonBtn = document.getElementById("xenon-summon-btn");
    const badgeEl = document.getElementById("xenon-card-badge");
    const descEl = document.getElementById("xenon-card-desc");
    const subEl = document.getElementById("xenon-card-sub");
    const statusBox = document.getElementById("xenon-landing-status");
    const telemetryText = document.getElementById("xenon-telemetry-text");
    const telemetryTimer = document.getElementById("xenon-telemetry-timer");
    const telemetryBar = document.getElementById("xenon-telemetry-bar");

    if (!alreadyAck) {
        let secondsLeft = 5;
        const readTimer = setInterval(() => {
            secondsLeft -= 1;
            if (secondsLeft > 0) {
                summonBtn.textContent = `Leggi l'informativa (${secondsLeft}s)`;
            } else {
                clearInterval(readTimer);
                summonBtn.disabled = false;
                summonBtn.textContent = "🚀 CHIAMA XENON";
                summonBtn.style.background = "rgba(0, 255, 157, 0.18)";
                summonBtn.style.borderColor = "#00ff9d";
                summonBtn.style.color = "#00ff9d";
                summonBtn.style.cursor = "pointer";
            }
        }, 1000);
    }

    function completeLanding() {
        stopLandingTimers();
        markXenonActive();
        card.remove();

        if (chatInput) chatInput.disabled = false;
        if (sendBtn) sendBtn.disabled = false;

        if (typeof onXenonLanded === "function") {
            onXenonLanded();
        }

        showTemporaryOrbitReminder(messagesBox);
        renderLiveOrbitCountdown(messagesBox, chatInput, sendBtn, () => {
            showSummonGate(messagesBox, chatInput, sendBtn, null);
        });

        const chatPanel = document.getElementById("xenon-chat-window");
        const isChatHidden = chatPanel && chatPanel.classList.contains("xenon-chat-hidden");
        if (isChatHidden) {
            showArrivalNotificationToast();
        } else if (chatInput) {
            chatInput.focus();
        }
    }

    summonBtn.addEventListener("click", async () => {
        if (summonBtn.disabled) return;

        try {
            sessionStorage.setItem(NOTICE_KEY, "1");
        } catch {}

        summonBtn.disabled = true;
        summonBtn.style.cursor = "wait";
        summonBtn.style.background = "rgba(56, 189, 248, 0.14)";
        summonBtn.style.borderColor = "#38bdf8";
        summonBtn.style.color = "#38bdf8";
        summonBtn.textContent = "🛸 RIENTRO DALL'ORBITA IN CORSO...";

        badgeEl.textContent = "🛸 TELEMETRIA ORBITALE - XENON IN ARRIVO";
        badgeEl.style.color = "#38bdf8";
        descEl.innerHTML =
            "<strong>Xenon sta scendendo sulla Terra!</strong> Se il motore neurale è già caldo atterrerà all'istante, altrimenti a freddo richiede fino a circa 2 minuti per l'accensione della GPU.";
        subEl.innerHTML =
            "✨ <em>Intanto esplora pure gli altri servizi nella pagina: ti avviseremo appena tocca terra e la chat si sbloccherà da sola.</em>";
        statusBox.style.display = "block";

        const startedAt = Date.now();
        stopLandingTimers();

        landingElapsedTimer = setInterval(() => {
            const elapsedSec = Math.floor((Date.now() - startedAt) / 1000);
            telemetryTimer.textContent = `${elapsedSec}s`;
            const pct = Math.min(94, 15 + Math.round((elapsedSec / 115) * 79));
            telemetryBar.style.width = `${pct}%`;

            if (elapsedSec < 25) {
                telemetryText.textContent = "📡 Verifica calore GPU in corso...";
            } else if (elapsedSec < 75) {
                telemetryText.textContent = "🔥 Accensione motore neurale su cloud...";
            } else {
                telemetryText.textContent = "🛬 Caricamento pesi AI e atterraggio finale...";
            }
        }, 1000);

        // 1. Invia il segnale di risveglio e attende che Cloudflare lo inoltri a RunPod
        await fetch(XENON_API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ warmup: true })
        }).catch(() => {});

        // 2. Attende 1,8s affinché RunPod apra la coda prima della prima verifica telemetria
        await new Promise(resolve => setTimeout(resolve, 1800));

        async function checkGpuReady() {
            const elapsedSec = Math.floor((Date.now() - startedAt) / 1000);
            try {
                const res = await fetch(XENON_API_URL, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ status_check: true })
                });

                if (res.ok) {
                    const data = await res.json().catch(() => ({}));
                    if (data.ready === true) {
                        telemetryBar.style.width = "100%";
                        completeLanding();
                        return;
                    }
                }
            } catch {}

            if (elapsedSec >= 180) {
                completeLanding();
            }
        }

        await checkGpuReady();
        if (document.getElementById("xenon-summon-card")) {
            landingPollTimer = setInterval(checkGpuReady, 4000);
        }
    });
}

window.toggleXenonChat = function (forceOpen) {
    const chatPanel = document.getElementById("xenon-chat-window");
    const messagesBox = document.getElementById("xenon-chat-messages");
    const chatInput = document.getElementById("xenon-chat-input");
    const sendBtn = document.getElementById("xenon-chat-send");
    if (!chatPanel) return;

    normalizeChatHeader(chatPanel);

    const shouldOpen =
        typeof forceOpen === "boolean"
            ? forceOpen
            : chatPanel.classList.contains("xenon-chat-hidden");

    if (shouldOpen) {
        removeArrivalToast();
        chatPanel.classList.remove("xenon-chat-hidden");

        if (messagesBox && chatInput && sendBtn) {
            if (isXenonStillOnEarth()) {
                chatInput.disabled = false;
                sendBtn.disabled = false;
                if (!document.getElementById("xenon-orbit-countdown")) {
                    renderLiveOrbitCountdown(messagesBox, chatInput, sendBtn, () => {
                        showSummonGate(messagesBox, chatInput, sendBtn, null);
                    });
                }
                setTimeout(() => chatInput.focus(), 120);
            } else {
                stopOrbitCountdown();
                const oldTimer = document.getElementById("xenon-orbit-countdown");
                if (oldTimer) oldTimer.remove();

                showSummonGate(messagesBox, chatInput, sendBtn, () => {
                    if (getChatHistory().length === 0 && !messagesBox.querySelector(".xenon-msg")) {
                        const bubble = document.createElement("div");
                        bubble.className = "xenon-msg xenon-msg-assistant";
                        bubble.innerHTML = formatMessageHTML(DEFAULT_WELCOME);
                        messagesBox.appendChild(bubble);
                    }
                });
            }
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

    normalizeChatHeader(chatPanel);

    function appendBubble(role, text) {
        const bubble = document.createElement("div");
        bubble.className = `xenon-msg ${role === "user" ? "xenon-msg-user" : "xenon-msg-assistant"}`;
        bubble.innerHTML = formatMessageHTML(text);
        messagesBox.appendChild(bubble);
        messagesBox.scrollTop = messagesBox.scrollHeight;
    }

    function renderSavedHistoryOnly() {
        messagesBox.innerHTML = "";
        const history = getChatHistory();
        history.forEach(msg => appendBubble(msg.role, msg.content));

        if (isXenonStillOnEarth()) {
            chatInput.disabled = false;
            sendBtn.disabled = false;
            renderLiveOrbitCountdown(messagesBox, chatInput, sendBtn, () => {
                showSummonGate(messagesBox, chatInput, sendBtn, null);
            });
        } else {
            chatInput.disabled = true;
            sendBtn.disabled = true;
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
            stopLandingTimers();
            stopOrbitCountdown();
            sessionStorage.removeItem(STORAGE_KEY);
            messagesBox.innerHTML = "";

            if (isXenonStillOnEarth()) {
                appendBubble("assistant", DEFAULT_WELCOME);
                renderLiveOrbitCountdown(messagesBox, chatInput, sendBtn, () => {
                    showSummonGate(messagesBox, chatInput, sendBtn, null);
                });
            } else {
                showSummonGate(messagesBox, chatInput, sendBtn, () => {
                    appendBubble("assistant", DEFAULT_WELCOME);
                });
            }
        });
    }

    chatForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const userText = chatInput.value.trim();
        if (!userText) return;

        if (!isXenonStillOnEarth()) {
            stopOrbitCountdown();
            showSummonGate(messagesBox, chatInput, sendBtn, null);
            return;
        }

        const oldTimer = document.getElementById("xenon-orbit-countdown");
        if (oldTimer) oldTimer.remove();

        chatInput.value = "";
        chatInput.disabled = true;
        sendBtn.disabled = true;

        appendBubble("user", userText);

        const history = getChatHistory();
        history.push({ role: "user", content: userText });

        const typingEl = document.createElement("div");
        typingEl.className = "xenon-typing";
        typingEl.textContent = "Xenon sta elaborando la risposta...";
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
                markXenonActive();
                history.push({ role: "assistant", content: reply });
                saveChatHistory(history);
                renderLiveOrbitCountdown(messagesBox, chatInput, sendBtn, () => {
                    showSummonGate(messagesBox, chatInput, sendBtn, null);
                });
            }
        } catch (err) {
            clearTimeout(timeoutId);
            console.error("Errore connessione Xenon:", err);
            typingEl.remove();
            appendBubble(
                "assistant",
                err.name === "AbortError"
                    ? "Il motore neurale sta completando l'elaborazione. Premi pure di nuovo Invio tra un paio di secondi!"
                    : "Connessione al motore di Xenon momentaneamente non disponibile. Riprova tra qualche istante oppure scrivi a info@theorbisproject.com."
            );
        } finally {
            if (!document.getElementById("xenon-summon-card")) {
                chatInput.disabled = false;
                sendBtn.disabled = false;
                chatInput.focus();
            }
        }
    });

    renderSavedHistoryOnly();
});
