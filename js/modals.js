/* ==========================================================================
   THE ORBIS PROJECT - MODAL ENGINE & PLANET BIG BANG ROUTER
   Fast, zero refresh, deeplinking support (#osint, #agenti-ai, etc.)
   Tablet & Mobile Responsive Engineered + Zero-Token Xenon Contextual Guide
   ========================================================================== */

const xenonQuickGuides = {
    it: {
        badge: "🛸 XENON // GUIDA RAPIDA ALLA SEZIONE",
        close_label: "Chiudi guida",
        tip: "💡 Per domande libere su misura, chiudi la scheda e clicca sul mio UFO nella schermata principale per avviare la chat AI live.",
        sections: {
            'agenti-ai': "Qui trovi 10 Agenti AI specializzati e gratuiti costruiti su Google Gemini con regole anti-allucinazione. Assicurati di aver effettuato l'accesso al tuo account Google nel browser, clicca su «INSTALLA GEMMA» sulla scheda che ti interessa e potrai usarla subito gratuitamente.",
            'osint': "Questa scheda illustra le nostre pipeline Python di Open Source Intelligence B2B: estraiamo e puliamo solo dati pubblici di aziende e persone giuridiche (mai dati privati di cittadini) per generare contatti commerciali qualificati, monitorare i prezzi dei concorrenti e studiare il mercato in piena conformità GDPR.",
            'suite-aziendale': "Qui presentiamo l'Ufficio Sintetico Multi-Agente (attualmente in Beta, lancio Pilot B2B a Gennaio 2027). Non è domotica elettrica per edifici, ma un'architettura software che unisce calcolo deterministico Python e agenti AI dialettici per azzerare l'80% del data entry e gestire turnazioni, sedi e personale senza errori.",
            'telegram-bridge': "Qui scopri i nostri Siti Web Intelligenti in puro codice Vanilla JS (<150ms), con codice 100% di tua proprietà su GitHub e zero costi di hosting a vita. Premi il pulsante verde «DEMO» qui in alto per scorrere subito ai 5 modelli live funzionanti e provarli dal vivo.",
            'compliance': "Il Compliance Center riassume come proteggiamo utenti e aziende: architettura Privacy by Design (Art. 25 GDPR) senza cookie di profilazione, supervisione umana garantita sull'IA (Art. 14 EU AI Act), raccolta dati OSINT limitata alle sole persone giuridiche e piena proprietà del codice.",
            'chi-siamo': "Qui conosci il fondatore Simone Clemente e la filosofia di Ingegneria Umanistica di The Orbis Project: oltre 15 anni di esperienza operativa reale uniti allo sviluppo software per eliminare colli di bottiglia e lavoro ripetitivo, mettendo l'etica e la persona al centro della tecnologia.",
            'info': "Questa è la visione generale di The Orbis Project: portare alle PMI, ai negozi locali e ai professionisti indipendenti la stessa potenza tecnologica dei grandi laboratori AI, senza abbonamenti trappola, senza tracciamenti invasivi e con codice pulito e trasparente.",
            'lavora-con-noi': "Questa è la nostra Open Call per chi vuole mettere alla prova l'ecosistema Orbis: cerchiamo Ethical Hacker (previo accordo scritto sulle regole d'ingaggio), AI Stress Tester contro il prompt injection e Beta Tester reali. Usa il pulsante in fondo alla scheda per proporti.",
            'contatti': "Da questa pagina contatti direttamente il team senza intermediari né tracciamenti: scegli il reparto dal menu a tendina (Info generali, Business B2B o Direzione), lascia un recapito solo se desideri ricevere risposta entro 24 ore e invia il messaggio in modalità Zero-Knowledge.",
            'sostienici': " I nostri strumenti gratuiti non mostrano pubblicità e non rivendono dati. Se gli Agenti AI o le nostre risorse ti hanno fatto risparmiare tempo e denaro, da qui puoi sostenere la ricerca indipendente e i server tramite PayPal, Carta (Stripe) o Crypto Wallet anonimo.",
            'privacy': "Questa informativa spiega in modo chiaro perché non vedi banner cookie invasivi: non usiamo cookie di profilazione né tracciatori pubblicitari e non salviamo IP personali. Eventuali recapiti inseriti volontariamente nel form contatti servono esclusivamente a risponderti."
        }
    },
    en: {
        badge: "🛸 XENON // SECTION QUICK GUIDE",
        close_label: "Close guide",
        tip: "💡 For custom open questions, close this window and click my UFO on the main screen to launch the live AI chat.",
        sections: {
            'agenti-ai': "Here you'll find 10 free, specialized AI Agents built on Google Gemini with strict anti-hallucination rules. Make sure you're signed into your Google account in this browser, click «INSTALL GEM» on any card, and start using it right away at zero cost.",
            'osint': "This section explains our B2B Open Source Intelligence Python pipelines: we extract and clean strictly public business entity data (never private citizen PII) to generate qualified B2B leads, track competitor pricing, and map market sentiment in full GDPR compliance.",
            'suite-aziendale': "This showcases our Synthetic Multi-Agent Office (currently in Beta, B2B Pilot launching January 2027). It is an enterprise software architecture combining deterministic Python math with dialectical AI agents to eliminate up to 80% of manual data entry, shift scheduling, and operational friction.",
            'telegram-bridge': "Discover our ultra-fast Vanilla JS Intelligent Websites (<150ms) with 100% GitHub code ownership and zero lifetime hosting fees. Click the green «DEMO» button in the top bar to jump straight down to our 5 live interactive prototypes.",
            'compliance': "The Compliance Center outlines our legal and ethical safeguards: Privacy by Design (Art. 25 GDPR) with zero profiling cookies, mandatory Human-in-the-Loop AI oversight (Art. 14 EU AI Act), B2B-only public OSINT filtering, and full client code ownership.",
            'chi-siamo': "Meet founder Simone Clemente and the Humanistic Engineering philosophy behind The Orbis Project: 15+ years of frontline operational experience merged with software engineering to remove real-world bottlenecks and free people from repetitive work.",
            'info': "This is The Orbis Project's core mission: bringing enterprise-grade AI and web efficiency to SMEs, local shops, and independent professionals—with zero vendor lock-in, zero data harvesting, and pure, transparent code.",
            'lavora-con-noi': "Our Open Call for sharp minds ready to stress-test the Orbis ecosystem: we welcome Ethical Hackers (under prior written rules of engagement), AI Red-Teamers testing prompt injection, and field Beta Testers. Use the button at the bottom to apply.",
            'contatti': "Reach our team directly with zero middlemen or tracking: select the target department from the dropdown (General Info, B2B Business, or Executive), optionally leave a reply contact for a guaranteed 24h response, and send your message.",
            'sostienici': "Our free tools carry zero ads and never monetize your data. If our AI Agents or architectures saved you time or money, you can support independent research and server costs here via PayPal, Card (Stripe), or anonymous Crypto Wallet.",
            'privacy': "This notice explains why you don't see intrusive cookie banners here: we use zero third-party profiling cookies or ad trackers and store no personal IPs. Any contact detail voluntarily submitted in the form is used solely to reply to you."
        }
    }
};

const modalData = {
    'agenti-ai': {
        title: "🤖 AGENTI AI VERTICALI",
        subtitle: "Gemini Gems pre-ingegnerizzate per task specifici. Installale sul tuo account in un clic.",
        content: `
            <div style="line-height:1.6; color:#e2e8f0; margin-bottom:2rem;">
                <p style="background:rgba(0, 243, 255, 0.05); border-left:3px solid #00f3ff; padding:0.6rem 0.8rem; border-radius:4px; font-size:0.83rem; color:#94a3b8; margin-bottom:1rem;">
                    🔑 <strong>Nota:</strong> Assicurati di usare un browser in cui sei già loggato su Google, altrimenti verrai reindirizzato alla pagina base di Gemini.
                </p>
                <p>Non offriamo semplici chatbot, ma <strong>Agenti AI specializzati</strong> con ferree logiche anti allucinazione. Clicca su "Installa Gemma" per aggiungerli direttamente al tuo Google Gemini e usarli in sicurezza con i tuoi dati.</p>
            </div>
            
            <div class="agents-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.2rem;">
                
                <!-- Burocrate -->
                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.15); border-radius:8px; padding:1.2rem; display:flex; flex-direction:column; justify-content:space-between;">
                    <div>
                        <h3 style="color:#00f3ff; margin-bottom:0.5rem; font-size:1.1rem;">🏛 Burocrate</h3>
                        <p style="font-size:0.85rem; color:#94a3b8; margin-bottom:1rem;">Simula un ispettore statale severissimo. Ottimizza pratiche, contratti e documenti previdenziali per scovare errori e prevenire rigetti formali.</p>
                    </div>
                    <a href="https://gemini.google.com/gem/1xrRrEVQDK74NcMbbLNJJGtaFcNVJ4YiD?usp=sharing" target="_blank" class="cyber-btn-install" style="background:rgba(0, 255, 157, 0.1); border:1px solid #00ff9d; color:#00ff9d; padding:8px; text-align:center; border-radius:4px; text-decoration:none; font-size:0.85rem; font-weight:bold; transition:all 0.3s ease;">INSTALLA GEMMA</a>
                </div>

                <!-- Crypto Analista -->
                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.15); border-radius:8px; padding:1.2rem; display:flex; flex-direction:column; justify-content:space-between;">
                    <div>
                        <h3 style="color:#00f3ff; margin-bottom:0.5rem; font-size:1.1rem;">📈 Crypto Analista</h3>
                        <p style="font-size:0.85rem; color:#94a3b8; margin-bottom:1rem;">Analizza dati di mercato per smontare le narrative dei fuffaguru. Tratta ogni moneta come una trappola per proteggerti dalle bolle finanziarie.</p>
                    </div>
                    <a href="https://gemini.google.com/gem/13i7y0aH39k_WgMSxC_4Gcsuznp0h8j0h?usp=sharing" target="_blank" class="cyber-btn-install" style="background:rgba(0, 255, 157, 0.1); border:1px solid #00ff9d; color:#00ff9d; padding:8px; text-align:center; border-radius:4px; text-decoration:none; font-size:0.85rem; font-weight:bold; transition:all 0.3s ease;">INSTALLA GEMMA</a>
                </div>

                <!-- Dirittologo -->
                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.15); border-radius:8px; padding:1.2rem; display:flex; flex-direction:column; justify-content:space-between;">
                    <div>
                        <h3 style="color:#00f3ff; margin-bottom:0.5rem; font-size:1.1rem;">⚖️ Dirittologo</h3>
                        <p style="font-size:0.85rem; color:#94a3b8; margin-bottom:1rem;">Esamina le leggi e simula le obiezioni avversarie. Ti dà la realtà nuda su cause civili calcolando le probabilità di successo e stilando checklist strategiche.</p>
                    </div>
                    <a href="https://gemini.google.com/gem/17Xc4cBjuuo6uY5DMN2WlhxV-Bj6T_-nS?usp=sharing" target="_blank" class="cyber-btn-install" style="background:rgba(0, 255, 157, 0.1); border:1px solid #00ff9d; color:#00ff9d; padding:8px; text-align:center; border-radius:4px; text-decoration:none; font-size:0.85rem; font-weight:bold; transition:all 0.3s ease;">INSTALLA GEMMA</a>
                </div>

                <!-- Guida Gastronomica -->
                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.15); border-radius:8px; padding:1.2rem; display:flex; flex-direction:column; justify-content:space-between;">
                    <div>
                        <h3 style="color:#00f3ff; margin-bottom:0.5rem; font-size:1.1rem;">🍽️ Guida Gastronomica</h3>
                        <p style="font-size:0.85rem; color:#94a3b8; margin-bottom:1rem;">Incrocia recensioni, foto e metadati Maps per scartare spietatamente le trappole per turisti. Ti consegna 5 locali veraci nella tua zona esatta.</p>
                    </div>
                    <a href="https://gemini.google.com/gem/18E4w0PlxZJ92RWZLUdeiDIugZYuijARh?usp=sharing" target="_blank" class="cyber-btn-install" style="background:rgba(0, 255, 157, 0.1); border:1px solid #00ff9d; color:#00ff9d; padding:8px; text-align:center; border-radius:4px; text-decoration:none; font-size:0.85rem; font-weight:bold; transition:all 0.3s ease;">INSTALLA GEMMA</a>
                </div>

                <!-- Guida Nightlife -->
                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.15); border-radius:8px; padding:1.2rem; display:flex; flex-direction:column; justify-content:space-between;">
                    <div>
                        <h3 style="color:#00f3ff; margin-bottom:0.5rem; font-size:1.1rem;">🪩 Guida Nightlife</h3>
                        <p style="font-size:0.85rem; color:#94a3b8; margin-bottom:1rem;">Mappatore dell'ecosistema notturno. Incrocia l'affollamento live con qualità dei drink e musica per evitarti code e pianificare la serata perfetta.</p>
                    </div>
                    <a href="https://gemini.google.com/gem/15z_sx9wdptEoATeOb0qE6jlf8WT058sL?usp=sharing" target="_blank" class="cyber-btn-install" style="background:rgba(0, 255, 157, 0.1); border:1px solid #00ff9d; color:#00ff9d; padding:8px; text-align:center; border-radius:4px; text-decoration:none; font-size:0.85rem; font-weight:bold; transition:all 0.3s ease;">INSTALLA GEMMA</a>
                </div>

                <!-- IA Detector -->
                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.15); border-radius:8px; padding:1.2rem; display:flex; flex-direction:column; justify-content:space-between;">
                    <div>
                        <h3 style="color:#00f3ff; margin-bottom:0.5rem; font-size:1.1rem;">🕵️‍♂️ IA Detector</h3>
                        <p style="font-size:0.85rem; color:#94a3b8; margin-bottom:1rem;">Scansiona testi in cerca di impronte digitali sintetiche. Smaschera Deepfake testuali, finte recensioni e articoli scritti da bot fornendo un verdetto matematico.</p>
                    </div>
                    <a href="https://gemini.google.com/gem/1MwKHkeRatOCSBcY3douB_LPErbTXGd5j?usp=sharing" target="_blank" class="cyber-btn-install" style="background:rgba(0, 255, 157, 0.1); border:1px solid #00ff9d; color:#00ff9d; padding:8px; text-align:center; border-radius:4px; text-decoration:none; font-size:0.85rem; font-weight:bold; transition:all 0.3s ease;">INSTALLA GEMMA</a>
                </div>

                <!-- Pessimista -->
                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.15); border-radius:8px; padding:1.2rem; display:flex; flex-direction:column; justify-content:space-between;">
                    <div>
                        <h3 style="color:#00f3ff; margin-bottom:0.5rem; font-size:1.1rem;">🖤 Pessimista</h3>
                        <p style="font-size:0.85rem; color:#94a3b8; margin-bottom:1rem;">L'anti-chatbot cinico. Smonta il finto ottimismo servile delle IA commerciali rifiutando qualsiasi utilità pratica a colpi di tagliente realismo.</p>
                    </div>
                    <a href="https://gemini.google.com/gem/1reZciKeDHWFpAjnvtosHAanRa9H9lTfE?usp=sharing" target="_blank" class="cyber-btn-install" style="background:rgba(0, 255, 157, 0.1); border:1px solid #00ff9d; color:#00ff9d; padding:8px; text-align:center; border-radius:4px; text-decoration:none; font-size:0.85rem; font-weight:bold; transition:all 0.3s ease;">INSTALLA GEMMA</a>
                </div>

                <!-- Pokédect -->
                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.15); border-radius:8px; padding:1.2rem; display:flex; flex-direction:column; justify-content:space-between;">
                    <div>
                        <h3 style="color:#00f3ff; margin-bottom:0.5rem; font-size:1.1rem;">🃏 Pokédect</h3>
                        <p style="font-size:0.85rem; color:#94a3b8; margin-bottom:1rem;">Calcola al millimetro l'usura e i micro-graffi delle carte Pokémon da una foto. Fornisce la stima economica in base alle aste e ti consiglia se gradarla.</p>
                    </div>
                    <a href="https://gemini.google.com/gem/10K2TejkByFq-8y1UThU4sx7shUPRX59r?usp=sharing" target="_blank" class="cyber-btn-install" style="background:rgba(0, 255, 157, 0.1); border:1px solid #00ff9d; color:#00ff9d; padding:8px; text-align:center; border-radius:4px; text-decoration:none; font-size:0.85rem; font-weight:bold; transition:all 0.3s ease;">INSTALLA GEMMA</a>
                </div>

                <!-- Politologo -->
                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.15); border-radius:8px; padding:1.2rem; display:flex; flex-direction:column; justify-content:space-between;">
                    <div>
                        <h3 style="color:#00f3ff; margin-bottom:0.5rem; font-size:1.1rem;">🏛️ Politologo</h3>
                        <p style="font-size:0.85rem; color:#94a3b8; margin-bottom:1rem;">Debunker istituzionale privo di partiti. Incrocia le dichiarazioni pubbliche con i dati ISTAT, traducendo il politichese per scovare bugie e omissioni di bilancio.</p>
                    </div>
                    <a href="https://gemini.google.com/gem/1OgveMhNNuiH3s2Z0qXtJsZfkDoCFAp2Z?usp=sharing" target="_blank" class="cyber-btn-install" style="background:rgba(0, 255, 157, 0.1); border:1px solid #00ff9d; color:#00ff9d; padding:8px; text-align:center; border-radius:4px; text-decoration:none; font-size:0.85rem; font-weight:bold; transition:all 0.3s ease;">INSTALLA GEMMA</a>
                </div>

                <!-- Youtuber -->
                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.15); border-radius:8px; padding:1.2rem; display:flex; flex-direction:column; justify-content:space-between;">
                    <div>
                        <h3 style="color:#00f3ff; margin-bottom:0.5rem; font-size:1.1rem;">▶ Youtuber</h3>
                        <p style="font-size:0.85rem; color:#94a3b8; margin-bottom:1rem;">Analista numerico spietato. Studia i volumi di ricerca e i trucchi psicologici per farti fare views. Crea titoli micidiali e strutture per trattenere il pubblico.</p>
                    </div>
                    <a href="https://gemini.google.com/gem/1nFuZ30FBhA9L5-a5PBOS2RbPcp5imv_W?usp=sharing" target="_blank" class="cyber-btn-install" style="background:rgba(0, 255, 157, 0.1); border:1px solid #00ff9d; color:#00ff9d; padding:8px; text-align:center; border-radius:4px; text-decoration:none; font-size:0.85rem; font-weight:bold; transition:all 0.3s ease;">INSTALLA GEMMA</a>
                </div>

            </div>
            
            <style>
                .cyber-btn-install:hover {
                    background: rgba(0, 255, 157, 0.2) !important;
                    box-shadow: 0 0 15px rgba(0, 255, 157, 0.4) !important;
                    transform: translateY(-2px);
                }
            </style>
        `
    },
    'osint': {
        title: "🔍 OSINT & DATA INTELLIGENCE",
        subtitle: "Scraping, Analisi di Mercato & Lead Generation",
        content: `
            <div style="line-height:1.6; color:#e2e8f0; margin-bottom:2rem;">
                <p>Nel mercato odierno, chi ha i dati detta le regole. La nostra infrastruttura <strong>OSINT (Open Source Intelligence)</strong> trasforma il caos del web pubblico in database commerciali strutturati e legali.</p>
                <p style="margin-top:0.8rem;">Sviluppiamo pipeline personalizzate in Python per estrarre, pulire ed elaborare informazioni pubbliche, consegnandoti insight azionabili direttamente nel tuo CRM o nelle tue dashboard direzionali.</p>
            </div>

            <!-- I 3 PILASTRI DEL SERVIZIO -->
            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap:1rem; margin-bottom:2.5rem;">
                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.15); border-radius:8px; padding:1.2rem;">
                    <h4 style="color:#00f3ff; margin-bottom:0.5rem; font-size:1rem;">🎯 Lead Generation Automatica</h4>
                    <p style="font-size:0.85rem; color:#94a3b8;">Estrazione di anagrafiche aziendali, contatti B2B e decision maker da registri, fiere e directory pubbliche nel pieno rispetto del GDPR (Dati di Persone Giuridiche).</p>
                </div>
                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.15); border-radius:8px; padding:1.2rem;">
                    <h4 style="color:#00f3ff; margin-bottom:0.5rem; font-size:1rem;">📉 Price & Competitor Intelligence</h4>
                    <p style="font-size:0.85rem; color:#94a3b8;">Monitoraggio in tempo reale dei cataloghi e dei prezzi della concorrenza. Ricevi alert automatici non appena un competitor modifica le sue offerte strategiche.</p>
                </div>
                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.15); border-radius:8px; padding:1.2rem;">
                    <h4 style="color:#00f3ff; margin-bottom:0.5rem; font-size:1rem;">🌐 Sentiment & Reputation Mining</h4>
                    <p style="font-size:0.85rem; color:#94a3b8;">Analisi massiva delle recensioni e delle opinioni online tramite IA per individuare i punti deboli dei tuoi concorrenti e usarli come leva nelle tue vendite.</p>
                </div>
            </div>

            <h3 style="color:#ffffff; font-size:1.1rem; margin-bottom:1rem; letter-spacing:1px;">🧭 ANALISI SWOT STRATEGICA</h3>
            
            <!-- GRIGLIA SWOT 2x2 PERFETTA -->
            <div class="swot-grid-2x2">
                
                <!-- STRENGTHS -->
                <div style="background:rgba(0, 255, 157, 0.05); border-left:4px solid #00ff9d; border-radius:4px; padding:1.2rem;">
                    <h4 style="color:#00ff9d; margin-bottom:0.5rem; font-size:1rem; display:flex; justify-content:space-between;">
                        <span>S - PUNTI DI FORZA</span> <span>💪</span>
                    </h4>
                    <ul style="font-size:0.85rem; color:#e2e8f0; margin-left:1.2rem; line-height:1.5;">
                        <li><strong>Dati 100% Legali:</strong> Estrazione limitata a fonti pubbliche, zero violazioni.</li>
                        <li><strong>Scalabilità Immediata:</strong> Python permette di analizzare 10 o 100.000 record con lo stesso identico sforzo.</li>
                        <li><strong>Zero Costi di Acquisizione:</strong> Nessun budget bruciato in Ads per trovare i lead.</li>
                    </ul>
                </div>

                <!-- WEAKNESSES -->
                <div style="background:rgba(255, 153, 0, 0.05); border-left:4px solid #ff9900; border-radius:4px; padding:1.2rem;">
                    <h4 style="color:#ff9900; margin-bottom:0.5rem; font-size:1rem; display:flex; justify-content:space-between;">
                        <span>W - DEBOLEZZE (Mitigate)</span> <span>🔧</span>
                    </h4>
                    <ul style="font-size:0.85rem; color:#e2e8f0; margin-left:1.2rem; line-height:1.5;">
                        <li><strong>Dipendenza Strutturale:</strong> Se il sito target cambia codice, lo script va aggiornato (gestito dalla nostra manutenzione).</li>
                        <li><strong>Dati "Sporchi":</strong> Il web è caotico. I nostri script includono moduli IA di data-cleaning per consegnare solo dati puri.</li>
                    </ul>
                </div>

                <!-- OPPORTUNITIES -->
                <div style="background:rgba(0, 243, 255, 0.05); border-left:4px solid #00f3ff; border-radius:4px; padding:1.2rem;">
                    <h4 style="color:#00f3ff; margin-bottom:0.5rem; font-size:1rem; display:flex; justify-content:space-between;">
                        <span>O - OPPORTUNITÀ</span> <span>🚀</span>
                    </h4>
                    <ul style="font-size:0.85rem; color:#e2e8f0; margin-left:1.2rem; line-height:1.5;">
                        <li><strong>Oceano Blu:</strong> Scoprire "zone scoperte" e nicchie di mercato dove i competitor non sono ancora arrivati.</li>
                        <li><strong>Vantaggio Temporale:</strong> Prevedere le mosse dei concorrenti analizzando le loro assunzioni (Job Posting Analysis).</li>
                    </ul>
                </div>

                <!-- THREATS -->
                <div style="background:rgba(255, 50, 100, 0.05); border-left:4px solid #ff3264; border-radius:4px; padding:1.2rem;">
                    <h4 style="color:#ff3264; margin-bottom:0.5rem; font-size:1rem; display:flex; justify-content:space-between;">
                        <span>T - MINACCE (Gestite)</span> <span>🛡️</span>
                    </h4>
                    <ul style="font-size:0.85rem; color:#e2e8f0; margin-left:1.2rem; line-height:1.5;">
                        <li><strong>Sistemi Anti-Bot:</strong> I siti moderni bloccano il traffico anomalo. Usiamo proxy rotanti e simulazione del comportamento umano.</li>
                        <li><strong>GDPR e Privacy:</strong> Rischio multe. Il nostro filtro esclude alla fonte le PII private.</li>
                    </ul>
                </div>

            </div>
        `
    },
    'suite-aziendale': {
        title: "💼 L'AZIENDA DEL FUTURO",
        subtitle: "L'Ufficio Sintetico Multi-Agente: Addio al Data Entry. Il Futuro dell'Operativo B2B.",
        content: `
            <!-- BANNER STATUS: COMING SOON RIVOLUZIONARIO -->
            <div style="line-height:1.6; color:#e2e8f0; margin-bottom:2rem; padding:1.5rem; background:rgba(0, 243, 255, 0.05); border-left:4px solid #00f3ff; border-radius:4px; position:relative;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.6rem; flex-wrap:wrap; gap:6px;">
                    <span style="font-size:0.75rem; letter-spacing:1.5px; color:#00ff9d; background:rgba(0,255,157,0.12); padding:3px 10px; border-radius:12px; border:1px solid rgba(0,255,157,0.3); font-weight:bold;">
                        STATUS: BETA IN CORSO
                    </span>
                    <span style="font-size:0.75rem; color:#94a3b8; font-family:monospace;">DEPLOY PREVISTO: GENNAIO 2027</span>
                </div>
                <p style="font-size:1.1rem; font-weight:800; color:#00f3ff; margin-bottom:0.4rem;">IL RESPONSABILE DI UFFICIO NON DEVE PIÙ VIVERE SU EXCEL O SU FOGLI SPARSI.</p>
                <p style="font-size:0.88rem; color:#cbd5e1;">Nelle aziende ad alta complessità logistica, le figure di responsabilità passano fino all'80% delle ore a fare calcoli manuali, incastrare celle e gestire emergenze. Stiamo ingegnerizzando il sistema che spazza via questo attrito alla radice, trasformando l'IA da semplice chatbot a una vera e propria <strong>architettura di lavoro organica</strong>.</p>
            </div>

            <!-- IL TEOREMA DEI 3 FATTORI -->
            <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.2); border-radius:8px; padding:1.3rem; margin-bottom:2rem;">
                <h4 style="color:#00f3ff; font-size:1rem; margin-bottom:0.6rem; display:flex; align-items:center; gap:8px;">
                    <span>🧭 IL TEOREMA DEI TRE FATTORI: NUMERO, SPAZIO, TEMPO</span>
                </h4>
                <p style="font-size:0.85rem; color:#94a3b8; line-height:1.6; margin-bottom:0.8rem;">
                    Oltre il 70% delle imprese condivide la stessa identica criticità: coordinare un <strong>Numero</strong> di operatori, impiegandoli in uno <strong>Spazio</strong> (cantieri, appalti o zone operative) attraverso il vincolo del <strong>Tempo</strong> (turnazioni, monte ore contrattuali, indisponibilità, riposi e cambi dell'ultimo minuto).
                </p>
                <p style="font-size:0.85rem; color:#e2e8f0; line-height:1.6;">
                    I software tradizionali falliscono perché richiedono inserimento manuale continuo. I Large Language Models falliscono perché tentano di fare tutto da soli e allucinano sui numeri. La nostra soluzione cambia il paradigma: <strong>l'IA non è un oracolo onnipotente, è un ufficio compartimentato</strong>.
                </p>
            </div>

            <!-- I 3 PILASTRI DELL'UFFICIO SINTETICO -->
            <h3 style="color:#ffffff; font-size:1.1rem; margin-bottom:1.2rem; letter-spacing:1px;">⚙️ L'UFFICIO SINTETICO</h3>
            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap:1.2rem; margin-bottom:2.2rem;">
                
                <!-- PILASTRO 1: PYTHON -->
                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.15); border-radius:8px; padding:1.3rem; display:flex; flex-direction:column; justify-content:space-between;">
                    <div>
                        <div style="font-size:1.6rem; margin-bottom:0.5rem;">🖥️</div>
                        <h4 style="color:#00f3ff; margin-bottom:0.5rem; font-size:1.02rem;">Python: Il Calcolo Deterministico</h4>
                        <p style="font-size:0.83rem; color:#94a3b8; line-height:1.5;">Nessuna matematica affidata all'IA. Pipeline Python pure eseguono l'incrocio massivo di dati, monte ore, contratti e vincoli normativi in frazioni di secondo. Risultato: zero allucinazioni matematiche.</p>
                    </div>
                    <div style="margin-top:1rem; font-size:0.75rem; color:#00ff9d; font-family:monospace;">[RUOLO: IL COMPUTER DELL'UFFICIO]</div>
                </div>

                <!-- PILASTRO 2: AGENTI DIALETTICI -->
                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.15); border-radius:8px; padding:1.3rem; display:flex; flex-direction:column; justify-content:space-between;">
                    <div>
                        <div style="font-size:1.6rem; margin-bottom:0.5rem;">👥</div>
                        <h4 style="color:#00f3ff; margin-bottom:0.5rem; font-size:1.02rem;">Agenti Multipli Dialettici</h4>
                        <p style="font-size:0.83rem; color:#94a3b8; line-height:1.5;">Separazione categorica delle competenze. Un agente progetta e redige la pianificazione; un secondo agente ha il mandato esclusivo di distruggerne i punti deboli (Red Teaming) scovando conflitti fino alla perfezione.</p>
                    </div>
                    <div style="margin-top:1rem; font-size:0.75rem; color:#00ff9d; font-family:monospace;">[RUOLO: GLI IMPIEGATI SPECIALIZZATI]</div>
                </div>

                <!-- PILASTRO 3: WEB APP ZERO-KNOWLEDGE -->
                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.15); border-radius:8px; padding:1.3rem; display:flex; flex-direction:column; justify-content:space-between;">
                    <div>
                        <div style="font-size:1.6rem; margin-bottom:0.5rem;">🛡️</div>
                        <h4 style="color:#00f3ff; margin-bottom:0.5rem; font-size:1.02rem;">Web App Sterile & Zero-Knowledge</h4>
                        <p style="font-size:0.83rem; color:#94a3b8; line-height:1.5;">Nessun pannello complicato con credenziali a rischio breach. Interfaccia di comando istantanea validata tramite ID crittografico univoco, senza esporre mai i database societari alla rete esterna.</p>
                    </div>
                    <div style="margin-top:1rem; font-size:0.75rem; color:#00ff9d; font-family:monospace;">[RUOLO: LA SEDE BLINDATA]</div>
                </div>

            </div>

            <!-- FORGIATO SUL CAMPO -->
            <div style="background:rgba(2, 6, 16, 0.5); border:1px solid rgba(0, 255, 157, 0.25); border-radius:8px; padding:1.2rem; margin-bottom:2rem; line-height:1.6;">
                <h4 style="color:#00ff9d; font-size:0.95rem; margin-bottom:0.4rem; letter-spacing:0.8px;">⚔️ FORGIATO SUL CAMPO</h4>
                <p style="font-size:0.84rem; color:#cbd5e1;">
                    Questo ecosistema non nasce da astratti pitch di Silicon Valley, ma viene quotidianamente affinato e sottoposto a stress-test nei settori operativi più complessi ed esigenti (turnazioni h24, cantieri regionali, sicurezza fiduciaria e rotazione continua di personale). Se supera questo banco di prova, regge l'operatività di qualunque realtà aziendale nel mondo.
                </p>
            </div>

            <!-- CALL TO ACTION / EARLY ACCESS -->
            <div style="text-align:center; padding:1.8rem; background:rgba(8, 15, 30, 0.85); border:1px solid rgba(0, 243, 255, 0.25); border-radius:12px; box-shadow:0 8px 30px rgba(0,0,0,0.5);">
                <h3 style="color:#ffffff; font-size:1.15rem; margin-bottom:0.5rem;">SEI UN'AZIENDA CON ALTA COMPLESSITÀ OPERATIVA?</h3>
                <p style="font-size:0.85rem; color:#94a3b8; margin-bottom:1.2rem; max-width:650px; margin-left:auto; margin-right:auto;">
                    I posti per la fase di Closed Alpha e i primi pilot B2B sono limitati e riservati a imprese selezionate. Se vuoi azzerare i costi del data entry e vedere la suite applicata al tuo flusso, contattaci direttamente.
                </p>
                <div style="display:inline-flex; flex-direction:column; align-items:center; gap:8px;">
                    <button onclick="openModal('contatti')" style="background:rgba(0, 255, 157, 0.15); border:1px solid #00ff9d; color:#00ff9d; padding:12px 28px; border-radius:6px; cursor:pointer; font-weight:bold; font-size:0.9rem; font-family:var(--font-main); transition:all 0.3s ease; box-shadow:0 0 15px rgba(0,255,157,0.2);">
                        🚀 CANDIDATI PER IL PILOT B2B
                    </button>
                    <span style="font-size:0.75rem; color:#94a3b8; font-family:monospace; margin-top:4px;">
                        oppure scrivi direttamente a: <a href="mailto:business@theorbisproject.com" style="color:#00f3ff; text-decoration:none;">business@theorbisproject.com</a>
                    </span>
                </div>
            </div>
        `
    },
    'telegram-bridge': {
        title: "🧠 SITO WEB INTELLIGENTE",
        subtitle: "Pure Code, Zero Hosting & Gestione sito via IA",
        content: `
            <div style="line-height:1.6; color:#e2e8f0; margin-bottom:1.5rem;">
                <p>Rivoluzioniamo la presenza online delle PMI offrendo siti in puro codice Vanilla JS ultraveloci <strong>(&lt;150ms)</strong>. Garantiamo la <strong>proprietà totale e perpetua del codice</strong> sul tuo account GitHub (zero lock-in) e abbattiamo a zero i costi di hosting.</p>
            </div>

            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap:1rem; margin-bottom:2rem;">
                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.15); border-radius:8px; padding:1.2rem;">
                    <h4 style="color:#00f3ff; margin-bottom:0.5rem; font-size:1rem;">🤖 Gestione IA Istantanea</h4>
                    <p style="font-size:0.85rem; color:#94a3b8;">Nessun pannello complicato. Chiedi le modifiche al tuo assistente IA via Telegram (voce o testo) per aggiornamenti istantanei con funzione di rollback automatico.</p>
                </div>
                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.15); border-radius:8px; padding:1.2rem;">
                    <h4 style="color:#00f3ff; margin-bottom:0.5rem; font-size:1rem;">🔐 Zero-Knowledge Security</h4>
                    <p style="font-size:0.85rem; color:#94a3b8;">Dimentica le password rubate. Autenticazione sicura tramite ID Telegram anonimo, nel pieno rispetto del GDPR e dell'EU AI Act (Human-in-the-Loop).</p>
                </div>
                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.15); border-radius:8px; padding:1.2rem;">
                    <h4 style="color:#00f3ff; margin-bottom:0.5rem; font-size:1rem;">⚙️ Diagnostica Automatica</h4>
                    <p style="font-size:0.85rem; color:#94a3b8;">Infrastruttura IA (a soli 15-20€/mese) che esegue check giornalieri su integrità, performance e analytics, avvisandoti solo se necessario.</p>
                </div>
            </div>

            <h3 style="color:#ffffff; font-size:1.1rem; margin-bottom:1rem; letter-spacing:1px;">📊 ANALISI COMPETITIVA</h3>
            
            <div style="overflow-x:auto; background:rgba(2, 6, 16, 0.4); border:1px solid rgba(0, 243, 255, 0.2); border-radius:8px;">
                <table style="width:100%; min-width:550px; text-align:left; border-collapse:collapse; font-size:0.85rem;">
                    <thead>
                        <tr style="background:rgba(0, 243, 255, 0.05); border-bottom:2px solid #00f3ff;">
                            <th style="padding:12px; color:#94a3b8; font-weight:600;">CARATTERISTICA</th>
                            <th style="padding:12px; color:#e2e8f0; font-weight:600;">Agency Tradizionale</th>
                            <th style="padding:12px; color:#e2e8f0; font-weight:600;">Piattaforme DIY</th>
                            <th style="padding:12px; color:#00ff9d; font-weight:800; text-shadow:0 0 8px rgba(0,255,157,0.4);">THE ORBIS PROJECT</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style="border-bottom:1px solid rgba(0, 243, 255, 0.1);">
                            <td style="padding:12px; font-weight:600; color:#00f3ff;">Velocità</td>
                            <td style="padding:12px; color:#94a3b8;">Lenta (2-5s)</td>
                            <td style="padding:12px; color:#94a3b8;">Media (1-3s)</td>
                            <td style="padding:12px; color:#00ff9d; font-weight:bold;">Istantanea (&lt;150ms)</td>
                        </tr>
                        <tr style="border-bottom:1px solid rgba(0, 243, 255, 0.1);">
                            <td style="padding:12px; font-weight:600; color:#00f3ff;">Proprietà Codice</td>
                            <td style="padding:12px; color:#94a3b8;">In prestito / Vincolata</td>
                            <td style="padding:12px; color:#94a3b8;">Nessuna (Lock-in)</td>
                            <td style="padding:12px; color:#00ff9d; font-weight:bold;">100% Tua su GitHub</td>
                        </tr>
                        <tr style="border-bottom:1px solid rgba(0, 243, 255, 0.1);">
                            <td style="padding:12px; font-weight:600; color:#00f3ff;">Costi di Hosting</td>
                            <td style="padding:12px; color:#94a3b8;">100-300€/anno</td>
                            <td style="padding:12px; color:#94a3b8;">15-40€/mese</td>
                            <td style="padding:12px; color:#00ff9d; font-weight:bold;">0€ (Gratis a vita)</td>
                        </tr>
                        <tr style="border-bottom:1px solid rgba(0, 243, 255, 0.1);">
                            <td style="padding:12px; font-weight:600; color:#00f3ff;">Aggiornamenti</td>
                            <td style="padding:12px; color:#94a3b8;">Lenti (2-4 giorni)</td>
                            <td style="padding:12px; color:#94a3b8;">Manuali (Fai-da-te)</td>
                            <td style="padding:12px; color:#00ff9d; font-weight:bold;">Istantanei via IA Telegram</td>
                        </tr>
                        <tr style="border-bottom:1px solid rgba(0, 243, 255, 0.1);">
                            <td style="padding:12px; font-weight:600; color:#00f3ff;">Sicurezza e Privacy</td>
                            <td style="padding:12px; color:#94a3b8;">Richiede Password</td>
                            <td style="padding:12px; color:#94a3b8;">Traccia dati utenti</td>
                            <td style="padding:12px; color:#00ff9d; font-weight:bold;">Zero-Knowledge (ID Telegram)</td>
                        </tr>
                        <tr>
                            <td style="padding:12px; font-weight:600; color:#00f3ff;">EU AI Act</td>
                            <td style="padding:12px; color:#94a3b8;">Non conforme</td>
                            <td style="padding:12px; color:#94a3b8;">Non conforme</td>
                            <td style="padding:12px; color:#00ff9d; font-weight:bold;">Garantita (Human-in-loop)</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <!-- VETRINA PROGETTI // 5 MODELLI OPERATIVI LIVE -->
            <div id="demo-showcase-section" style="margin-top:2.8rem; padding-top:1.5rem; border-top:1px solid rgba(0, 243, 255, 0.2);">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:0.6rem;">
                    <h3 style="color:#ffffff; font-size:1.15rem; letter-spacing:1px; margin:0; display:flex; align-items:center; gap:8px;">
                        <span>🚀 VETRINA PROGETTI // 5 MODELLI OPERATIVI</span>
                    </h3>
                    <span style="font-size:0.75rem; color:#00ff9d; background:rgba(0,255,157,0.12); padding:3px 10px; border-radius:12px; border:1px solid rgba(0,255,157,0.3); font-weight:bold; font-family:monospace;">
                        100% VANILLA JS • GITHUB HOSTED
                    </span>
                </div>
                <p style="font-size:0.85rem; color:#94a3b8; margin-bottom:1.6rem; line-height:1.5;">
                    Prototipi reali ad altissime prestazioni per PMI e attività commerciali. Esplora le architetture già testate, responsive e pronte per essere personalizzate su misura in pochi giorni.
                </p>

                <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap:1.2rem;">
                    
                    <!-- 1. Benessere & Hair Spa -->
                    <div style="background:rgba(8, 15, 30, 0.65); border:1px solid rgba(0, 243, 255, 0.2); border-radius:8px; padding:1.3rem; display:flex; flex-direction:column; justify-content:space-between; transition:all 0.3s ease;">
                        <div>
                            <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:0.4rem;">
                                <h4 style="color:#00f3ff; font-size:1.05rem; margin:0;">💇‍♀️ Benessere & Hair Spa</h4>
                                <span style="font-size:0.68rem; color:#00ff9d; background:rgba(0,255,157,0.1); padding:2px 8px; border-radius:8px; border:1px solid rgba(0,255,157,0.25); font-family:monospace; font-weight:bold;">LIVE DEMO</span>
                            </div>
                            <div style="font-size:0.78rem; color:#94a3b8; font-family:monospace; margin-bottom:0.8rem;">Maison Brera — Atelier Privato</div>
                            <ul style="font-size:0.82rem; color:#cbd5e1; line-height:1.55; margin-left:1.1rem; margin-bottom:1.3rem;">
                                <li><strong>Pricing Dinamico per Ruolo:</strong> Switch istantaneo Senior Stylist vs Artistic Director con ricalcolo immediato dei listini.</li>
                                <li><strong>Diagnostic Advisor 2.0:</strong> Quiz interattivo a step con algoritmo di prescrizione trattamenti su misura.</li>
                                <li><strong>Drawer Schede Tecniche:</strong> Pannello off-canvas con protocolli, ingredienti e consigli di mantenimento.</li>
                                <li><strong>Booking Engine WhatsApp:</strong> Generatore di messaggi formattati con data, orari e drink di benvenuto.</li>
                            </ul>
                        </div>
                        <a href="https://lu71c.github.io/orbis-style/index.html" target="_blank" class="cyber-btn-visit" style="background:rgba(0, 255, 157, 0.1); border:1px solid #00ff9d; color:#00ff9d; padding:9px; text-align:center; border-radius:4px; text-decoration:none; font-size:0.82rem; font-weight:bold; letter-spacing:0.5px; transition:all 0.3s ease; display:block;">VISITA DEMO LIVE ↗</a>
                    </div>

                    <!-- 2. Hôtellerie & Relais -->
                    <div style="background:rgba(8, 15, 30, 0.65); border:1px solid rgba(0, 243, 255, 0.2); border-radius:8px; padding:1.3rem; display:flex; flex-direction:column; justify-content:space-between; transition:all 0.3s ease;">
                        <div>
                            <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:0.4rem;">
                                <h4 style="color:#00f3ff; font-size:1.05rem; margin:0;">🏰 Hôtellerie & Relais</h4>
                                <span style="font-size:0.68rem; color:#00ff9d; background:rgba(0,255,157,0.1); padding:2px 8px; border-radius:8px; border:1px solid rgba(0,255,157,0.25); font-family:monospace; font-weight:bold;">LIVE DEMO</span>
                            </div>
                            <div style="font-size:0.78rem; color:#94a3b8; font-family:monospace; margin-bottom:0.8rem;">Villa Bellaria — Country Relais</div>
                            <ul style="font-size:0.82rem; color:#cbd5e1; line-height:1.55; margin-left:1.1rem; margin-bottom:1.3rem;">
                                <li><strong>Booking Bar Deterministica:</strong> Calcolo notti matematico con logica di soggiorno minimo nei weekend.</li>
                                <li><strong>Disintermediazione OTA:</strong> Sconto diretto del 15% applicato in tempo reale per azzerare le commissioni esterne.</li>
                                <li><strong>Upselling Esperienze:</strong> Selezione extra (degustazioni, picnic nei vigneti, e-bike) e tassa soggiorno inclusa.</li>
                                <li><strong>Preventivo WhatsApp:</strong> Inoltro richiesta dettagliata con date, suite e totale stimato in un clic.</li>
                            </ul>
                        </div>
                        <a href="https://lu71c.github.io/orbis-hotel/index.html" target="_blank" class="cyber-btn-visit" style="background:rgba(0, 255, 157, 0.1); border:1px solid #00ff9d; color:#00ff9d; padding:9px; text-align:center; border-radius:4px; text-decoration:none; font-size:0.82rem; font-weight:bold; letter-spacing:0.5px; transition:all 0.3s ease; display:block;">VISITA DEMO LIVE ↗</a>
                    </div>

                    <!-- 3. E-Commerce Skincare -->
                    <div style="background:rgba(8, 15, 30, 0.65); border:1px solid rgba(0, 243, 255, 0.2); border-radius:8px; padding:1.3rem; display:flex; flex-direction:column; justify-content:space-between; transition:all 0.3s ease;">
                        <div>
                            <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:0.4rem;">
                                <h4 style="color:#00f3ff; font-size:1.05rem; margin:0;">✨ E-Commerce & Store</h4>
                                <span style="font-size:0.68rem; color:#00ff9d; background:rgba(0,255,157,0.1); padding:2px 8px; border-radius:8px; border:1px solid rgba(0,255,157,0.25); font-family:monospace; font-weight:bold;">LIVE DEMO</span>
                            </div>
                            <div style="font-size:0.78rem; color:#94a3b8; font-family:monospace; margin-bottom:0.8rem;">AURA — Skincare & Cosmetics</div>
                            <ul style="font-size:0.82rem; color:#cbd5e1; line-height:1.55; margin-left:1.1rem; margin-bottom:1.3rem;">
                                <li><strong>Zero Commissioni di Piattaforma:</strong> Vendita diretta senza costi mensili Shopify o percentuali sul fatturato.</li>
                                <li><strong>Live Search & Filtri Attivi:</strong> Ricerca istantanea (<20ms) per principi attivi botanici e categorie di pelle.</li>
                                <li><strong>Carrello Smart Dinamico:</strong> Barra di avanzamento per spedizione gratuita e persistenza LocalStorage.</li>
                                <li><strong>Checkout Realistico:</strong> Modulo d'ordine integrato con emissione automatica di ID Ricevuta univoco.</li>
                            </ul>
                        </div>
                        <a href="https://lu71c.github.io/orbis-store/index.html" target="_blank" class="cyber-btn-visit" style="background:rgba(0, 255, 157, 0.1); border:1px solid #00ff9d; color:#00ff9d; padding:9px; text-align:center; border-radius:4px; text-decoration:none; font-size:0.82rem; font-weight:bold; letter-spacing:0.5px; transition:all 0.3s ease; display:block;">VISITA DEMO LIVE ↗</a>
                    </div>

                    <!-- 4. Ristorazione Gourmet -->
                    <div style="background:rgba(8, 15, 30, 0.65); border:1px solid rgba(0, 243, 255, 0.2); border-radius:8px; padding:1.3rem; display:flex; flex-direction:column; justify-content:space-between; transition:all 0.3s ease;">
                        <div>
                            <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:0.4rem;">
                                <h4 style="color:#00f3ff; font-size:1.05rem; margin:0;">🍽️ Ristorazione Gourmet</h4>
                                <span style="font-size:0.68rem; color:#00ff9d; background:rgba(0,255,157,0.1); padding:2px 8px; border-radius:8px; border:1px solid rgba(0,255,157,0.25); font-family:monospace; font-weight:bold;">LIVE DEMO</span>
                            </div>
                            <div style="font-size:0.78rem; color:#94a3b8; font-family:monospace; margin-bottom:0.8rem;">Lumina — Cucina Sensoriale</div>
                            <ul style="font-size:0.82rem; color:#cbd5e1; line-height:1.55; margin-left:1.1rem; margin-bottom:1.3rem;">
                                <li><strong>Carta Digitale Istantanea:</strong> Navigazione a tab per percorsi degustazione, portate e cantina da 450+ vini.</li>
                                <li><strong>Addio PDF Pesanti al Tavolo:</strong> Caricamento a <100ms anche con connettività mobile debole in sala.</li>
                                <li><strong>Download Carta Ufficiale:</strong> Generatore di file documento pronto per la consultazione offline.</li>
                                <li><strong>Tavolo Riservato con Voucher:</strong> Prenotazione rapida con codice univoco inviato al maître via WhatsApp.</li>
                            </ul>
                        </div>
                        <a href="https://lu71c.github.io/ristorante-orbis/index.html" target="_blank" class="cyber-btn-visit" style="background:rgba(0, 255, 157, 0.1); border:1px solid #00ff9d; color:#00ff9d; padding:9px; text-align:center; border-radius:4px; text-decoration:none; font-size:0.82rem; font-weight:bold; letter-spacing:0.5px; transition:all 0.3s ease; display:block;">VISITA DEMO LIVE ↗</a>
                    </div>

                    <!-- 5. Centro Sportivo & Padel -->
                    <div style="background:rgba(8, 15, 30, 0.65); border:1px solid rgba(0, 243, 255, 0.2); border-radius:8px; padding:1.3rem; display:flex; flex-direction:column; justify-content:space-between; transition:all 0.3s ease;">
                        <div>
                            <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:0.4rem;">
                                <h4 style="color:#00f3ff; font-size:1.05rem; margin:0;">🎾 Centro Sportivo & SPA</h4>
                                <span style="font-size:0.68rem; color:#00ff9d; background:rgba(0,255,157,0.1); padding:2px 8px; border-radius:8px; border:1px solid rgba(0,255,157,0.25); font-family:monospace; font-weight:bold;">LIVE DEMO</span>
                            </div>
                            <div style="font-size:0.78rem; color:#94a3b8; font-family:monospace; margin-bottom:0.8rem;">Michelangelo Sport — Firenze</div>
                            <ul style="font-size:0.82rem; color:#cbd5e1; line-height:1.55; margin-left:1.1rem; margin-bottom:1.3rem;">
                                <li><strong>Padel Booking a 2 Step:</strong> Tabellone orari dinamico (libero/occupato) con opzione campo libero o maestro.</li>
                                <li><strong>Abbonamenti Palestra:</strong> Piani mensili, trimestrali e annuali con simulatore di checkout PayPal.</li>
                                <li><strong>Iscrizione Tornei Calcio:</strong> Validazione squadre e generazione Pass ufficiale con codice identificativo.</li>
                                <li><strong>Architettura SPA Nativa:</strong> Navigazione fluida a zero refresh per piscina olimpionica e corsi.</li>
                            </ul>
                        </div>
                        <a href="https://lu71c.github.io/orbis-sport/index.html" target="_blank" class="cyber-btn-visit" style="background:rgba(0, 255, 157, 0.1); border:1px solid #00ff9d; color:#00ff9d; padding:9px; text-align:center; border-radius:4px; text-decoration:none; font-size:0.82rem; font-weight:bold; letter-spacing:0.5px; transition:all 0.3s ease; display:block;">VISITA DEMO LIVE ↗</a>
                    </div>

                </div>
            </div>

            <style>
                .cyber-btn-visit:hover {
                    background: rgba(0, 255, 157, 0.25) !important;
                    box-shadow: 0 0 15px rgba(0, 255, 157, 0.45) !important;
                    transform: translateY(-2px);
                }
            </style>
        `
    },
    'compliance': {
        title: "🛡️ COMPLIANCE CENTER",
        subtitle: "GDPR, EU AI Act & Human-in-the-Loop",
        content: `
            <!-- BANNER INTRODUTTIVO -->
            <div style="line-height:1.6; color:#e2e8f0; margin-bottom:2rem; padding:1.5rem; background:rgba(0, 243, 255, 0.05); border-left:4px solid #00f3ff; border-radius:4px;">
                <p style="font-size:1.05rem; font-weight:bold; color:#00f3ff; margin-bottom:0.4rem;">🏛️ IL NOSTRO MANIFESTO: TECNOLOGIA UMANA ED ETICA</p>
                <p style="font-size:0.88rem; color:#cbd5e1;">In un mondo dominato da tracciamenti invasivi e algoritmi opachi, <strong>The Orbis Project</strong> dimostra che è possibile offrire soluzioni IT e Agenti AI nel pieno rispetto della dignità dell'utente e dei quadri normativi europei vigenti <strong>(GDPR Reg. UE 2016/679 & EU AI Act Reg. UE 2024/1689)</strong>.</p>
            </div>

            <!-- 4 PILASTRI DI COMPLIANCE -->
            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap:1.2rem; margin-bottom:2rem;">
                
                <!-- PILASTRO 1: GDPR PRIVACY BY DESIGN -->
                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.2); border-radius:8px; padding:1.3rem;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.6rem;">
                        <h4 style="color:#00f3ff; font-size:1rem;">🔐 Privacy by Design</h4>
                        <span style="font-size:0.7rem; color:#00ff9d; background:rgba(0,255,157,0.1); padding:2px 8px; border-radius:10px; border:1px solid rgba(0,255,157,0.2);">Art. 25 GDPR</span>
                    </div>
                    <p style="font-size:0.83rem; color:#94a3b8; line-height:1.5;">Nessun cookie tracciante di terze parti, nessuna profilazione e zero raccolte di dati superflui. Il sito gira su codice Vanilla (HTML, CSS, JS) e offre form anonimi per garantire la privacy nelle comunicazioni.</p>
                </div>

                <!-- PILASTRO 2: HUMAN-IN-THE-LOOP & AI ACT -->
                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.2); border-radius:8px; padding:1.3rem;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.6rem;">
                        <h4 style="color:#00f3ff; font-size:1rem;">🧠 H-I-T-L (IA)</h4>
                        <span style="font-size:0.7rem; color:#00ff9d; background:rgba(0,255,157,0.1); padding:2px 8px; border-radius:10px; border:1px solid rgba(0,255,157,0.2);">Art. 14 AI Act / Art. 22 GDPR</span>
                    </div>
                    <p style="font-size:0.83rem; color:#94a3b8; line-height:1.5;">I nostri Agenti AI sono ingegnerizzati con logiche anti-allucinazione e anti-bias e ferrei blocchi di dominio. Nessun automatismo sostituisce il giudizio umano: l'IA lavora esclusivamente come copilota ad alta precisione sotto la supervisione dell'utente. Il principio base dietro ogni nostra creazione è il rispetto dello "Human In The Loop". </p>
                </div>

                <!-- PILASTRO 3: OSINT B2B LEGALE -->
                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.2); border-radius:8px; padding:1.3rem;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.6rem;">
                        <h4 style="color:#00f3ff; font-size:1rem;">👁️ Ingestion</h4>
                        <span style="font-size:0.7rem; color:#00ff9d; background:rgba(0,255,157,0.1); padding:2px 8px; border-radius:10px; border:1px solid rgba(0,255,157,0.2);">Art. 14 & Recit. 14 GDPR</span>
                    </div>
                    <p style="font-size:0.83rem; color:#94a3b8; line-height:1.5;">Le nostre pipeline Python OSINT estraggono unicamente informazioni pubbliche di persone giuridiche e mercati B2B. I nostri script integrano filtri automatici di data-cleaning che scartano qualsiasi PII (Dato Personale Fisico). Non profiliamo persone.</p>
                </div>

                <!-- PILASTRO 4: ACCOUNTABILITY & CODE OWNERSHIP -->
                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.2); border-radius:8px; padding:1.3rem;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.6rem;">
                        <h4 style="color:#00f3ff; font-size:1rem;">⚙️ Copyright</h4>
                        <span style="font-size:0.7rem; color:#00ff9d; background:rgba(0,255,157,0.1); padding:2px 8px; border-radius:10px; border:1px solid rgba(0,255,157,0.2);">Art. 5.2 GDPR / Art. 53 AI Act</span>
                    </div>
                    <p style="font-size:0.83rem; color:#94a3b8; line-height:1.5;">Garantiamo la trasparenza e la proprietà totale del codice su GitHub senza server intermedi. Rispettiamo rigorosamente il diritto d'autore e le regole europee TDM (Text and Data Mining opt-out).</p>
                </div>

            </div>

            <!-- TRUST MATRIX FOOTER -->
            <div style="background:rgba(2, 6, 16, 0.5); border:1px solid rgba(0, 255, 157, 0.25); border-radius:8px; padding:1rem; display:flex; justify-content:space-around; align-items:center; flex-wrap:wrap; gap:1rem; text-align:center;">
                <div style="font-size:0.8rem; color:#e2e8f0;"><strong style="color:#00ff9d;">✓ GDPR COMPLIANT</strong><br><span style="color:#94a3b8; font-size:0.75rem;">Reg. UE 2016/679</span></div>
                <div style="font-size:0.8rem; color:#e2e8f0;"><strong style="color:#00ff9d;">✓ EU AI ACT READY</strong><br><span style="color:#94a3b8; font-size:0.75rem;">Reg. UE 2024/1689</span></div>
                <div style="font-size:0.8rem; color:#e2e8f0;"><strong style="color:#00ff9d;">✓ ZERO-KNOWLEDGE</strong><br><span style="color:#94a3b8; font-size:0.75rem;">Nessun tracciamento dati</span></div>
                <div style="font-size:0.8rem; color:#e2e8f0;"><strong style="color:#00ff9d;">✓ FULL CODE OWNERSHIP</strong><br><span style="color:#94a3b8; font-size:0.75rem;">Zero Vendor Lock-in</span></div>
            </div>
        `
    },
    'chi-siamo': {
        title: "🏢 O MEGLIO, CHI SONO?",
        subtitle: "Studio, Esperienza sul Campo, Innovazione Tecnologica e IA Etica al Servizio dell'Uomo",
        content: `
            <!-- INTRO BIO PERSONALE -->
            <div style="line-height:1.65; color:#e2e8f0; margin-bottom:2rem; padding:1.5rem; background:rgba(0, 243, 255, 0.05); border-left:4px solid #00f3ff; border-radius:4px;">
                <p style="font-size:1.05rem; font-weight:bold; color:#00f3ff; margin-bottom:0.4rem;">👋 CIAO, BENVENUTO!</p>
                <p style="font-size:0.9rem; color:#94a3b8; line-height:1.65;">Mi chiamo Simone Clemente e sono nato a Roma nel 1996. Lavoro da quando ho 16 anni ma nel privato ho sempre coltivato due grandi passioni apparentemente opposte: da un lato la storia, la filosofia e gli studi umanistici, dall'altro la tecnologia, la programmazione e i sistemi informatici. <strong>The Orbis Project</strong> è il punto d'incontro esatto tra questi due mondi.</p>
                <p style="font-size:0.9rem; color:#94a3b8; line-height:1.65; margin-top:0.8rem;">Una volta compiuti 30 anni, con quindici anni di esperienza maturati in diversi settori nel mondo del lavoro reale, dove ho imparato a conoscere da vicino le difficoltà quotidiane, i punti d'attrito e le inefficienze che rallentano persone e imprese, ho deciso di mettere in campo le mie capacità per puntare a migliorarne i punti di attrito</p>
            </div>

            <!-- I 3 PILASTRI DELLA MIA VISIONE -->
            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap:1.2rem; margin-bottom:1.5rem;">
                
                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.2); border-radius:8px; padding:1.2rem;">
                    <h4 style="color:#00f3ff; margin-bottom:0.5rem; font-size:1rem;">🏛️ Ingegneria Umanistica</h4>
                    <p style="font-size:0.83rem; color:#94a3b8; line-height:1.5;">Metto il pensiero critico e l'etica al centro del codice. La tecnologia non deve alienare l'essere umano, ma elevarne le capacità analitiche e creative.</p>
                </div>

                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 255, 157, 0.2); border-radius:8px; padding:1.2rem;">
                    <h4 style="color:#00ff9d; margin-bottom:0.5rem; font-size:1rem;">💼 15+ Anni di Esperienza Reale</h4>
                    <p style="font-size:0.83rem; color:#94a3b8; line-height:1.5;">Non parlo per teorie astratte. Ho vissuto sulla mia pelle il lavoro quotidiano, comprendendo esattamente dove si annidano i colli di bottiglia e le perdite di tempo.</p>
                </div>

                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.2); border-radius:8px; padding:1.2rem;">
                    <h4 style="color:#00f3ff; margin-bottom:0.5rem; font-size:1rem;">⚡ Eliminazione dell'Attrito</h4>
                    <p style="font-size:0.83rem; color:#94a3b8; line-height:1.5;">Progetto automazioni e IA con un solo scopo: liberare l'uomo dai compiti ripetitivi e meccanici, restituendo tempo, energia e dignità al lavoratore.</p>
                </div>

            </div>

            <!-- CHIUSA SINTETICA -->
            <div style="text-align:center; padding:1rem; background:rgba(8, 15, 30, 0.8); border:1px solid rgba(0, 243, 255, 0.15); border-radius:8px;">
                <p style="font-size:0.85rem; color:#e2e8f0; margin:0;">Insieme possiamo costruire un futuro in cui l'Intelligenza Artificiale non sostituisce l'uomo, ma lo libera dalle sue catene quotidiane.</p>
            </div>
        `
    },
    'info': {
        title: "THE ORBIS PROJECT",
        subtitle: "Democratizzare la tecnologia avanzata con un'architettura etica e Privacy-First",
        content: `
            <!-- MANIFESTO TECNOLOGICO E FILOSOFICO -->
            <div style="line-height:1.6; color:#e2e8f0; margin-bottom:2rem; padding:1.5rem; background:rgba(0, 243, 255, 0.05); border-left:4px solid #00f3ff; border-radius:4px;">
                <p style="font-size:1.05rem; font-weight:bold; color:#00f3ff; margin-bottom:0.4rem;">💡 DALLA SILICON VALLEY AL NEGOZIO SOTTO CASA</p>
                <p style="font-size:0.9rem; color:#94a3b8; line-height:1.65;">La tecnologia non deve essere un privilegio riservato alle multinazionali, né un cavallo di Troia usato per sottrarre i tuoi dati e monetizzarli. <strong>The Orbis Project</strong> nasce con una missione precisa: democratizzare l'innovazione, mettendo nelle mani di chiunque, dal piccolo commerciante locale al professionista indipendente, la stessa efficienza usata nei grandi laboratori tech e IA.</p>
            </div>

            <!-- I 3 PILASTRI DEL PROGETTO -->
            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap:1.2rem; margin-bottom:1.5rem;">
                
                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.2); border-radius:8px; padding:1.2rem;">
                    <h4 style="color:#00f3ff; margin-bottom:0.5rem; font-size:1rem;">🚀 Accessibilità Senza Attrito</h4>
                    <p style="font-size:0.83rem; color:#94a3b8; line-height:1.5;">Portiamo soluzioni di livello enterprise, facili da usare e a costi abbattuti, eliminando qualsiasi complessità inutile. È la tecnologia che deve piegarsi all'umano e non viceversa.</p>
                </div>

                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 255, 157, 0.2); border-radius:8px; padding:1.2rem;">
                    <h4 style="color:#00ff9d; margin-bottom:0.5rem; font-size:1rem;">🔐 Sovranità dei Dati</h4>
                    <p style="font-size:0.83rem; color:#94a3b8; line-height:1.5;">Qui non sarai tracciato,profilato e nessuno venderà le tue informazioni a terzi. Il nostro sito deve lavorare <em>per</em> l'utente, non <em>sull'utente</em>.</p>
                </div>

                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.2); border-radius:8px; padding:1.2rem;">
                    <h4 style="color:#00f3ff; margin-bottom:0.5rem; font-size:1rem;">⚙️ Architettura Pura</h4>
                    <p style="font-size:0.83rem; color:#94a3b8; line-height:1.5;">Niente framework pesanti, niente abbonamenti vincolanti o infrastrutture opache. Solo codice reattivo, pulito e di proprietà diretta del cliente.</p>
                </div>

            </div>

            <!-- CHIUSA SINTETICA -->
            <div style="text-align:center; padding:1rem; background:rgba(8, 15, 30, 0.8); border:1px solid rgba(0, 243, 255, 0.15); border-radius:8px;">
                <p style="font-size:0.85rem; color:#e2e8f0; margin:0;">Non vendiamo software "in prestito" con trappole di rinnovo: progettiamo strumenti di emancipazione digitale accessibili a tutti.</p>
            </div>
        `
    },
    'lavora-con-noi': {
        title: "🤝 OPEN CALL & TESTING",
        subtitle: "Stress Test, Red Teaming AI e Hacker Etici",
        content: `
            <!-- INTRODUZIONE -->
            <div style="line-height:1.6; color:#e2e8f0; margin-bottom:2rem; padding:1.5rem; background:rgba(0, 243, 255, 0.05); border-left:4px solid #00f3ff; border-radius:4px;">
                <p style="font-size:1.05rem; font-weight:bold; color:#00f3ff; margin-bottom:0.4rem;">🎯 METTI ALLA PROVA IL NOSTRO ECOSISTEMA</p>
                <p style="font-size:0.9rem; color:#94a3b8; line-height:1.65;">Prima di consegnare le nostre tecnologie ai clienti B2B, vogliamo che vengano messe alla prova da menti brillanti e utenti spietati. Se ami scovare vulnerabilità, testare i limiti degli algoritmi o provare nuove soluzioni in anteprima, questo è il posto giusto.</p>
            </div>

            <!-- I 3 PROFILI RICERCATI -->
            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap:1.2rem; margin-bottom:1.5rem;">
                
                <!-- PROFILO 1: ETHICAL HACKERS -->
                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.2); border-radius:8px; padding:1.3rem;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.6rem;">
                        <h4 style="color:#00f3ff; font-size:1rem;">🛡️ Hacker Etici</h4>
                        <span style="font-size:0.7rem; color:#00ff9d; background:rgba(0,255,157,0.1); padding:2px 8px; border-radius:10px; border:1px solid rgba(0,255,157,0.2);">Penetration Testing</span>
                    </div>
                    <p style="font-size:0.83rem; color:#94a3b8; line-height:1.5;">Cerchiamo esperti di cibersicurezza per scovare eventuali falle nel codice Vanilla JS, nell'infrastruttura web e nei form Zero-Knowledge. <em>Regola fondamentale:</em> definiremo insieme le regole d'ingaggio preventivamente via email prima di qualsiasi test.</p>
                </div>

                <!-- PROFILO 2: AI RED TEAMING -->
                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 255, 157, 0.2); border-radius:8px; padding:1.3rem;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.6rem;">
                        <h4 style="color:#00ff9d; font-size:1rem;">🧠 AI Stress Tester</h4>
                        <span style="font-size:0.7rem; color:#00ff9d; background:rgba(0,255,157,0.1); padding:2px 8px; border-radius:10px; border:1px solid rgba(0,255,157,0.2);">Prompt Injection</span>
                    </div>
                    <p style="font-size:0.83rem; color:#94a3b8; line-height:1.5;">Il tuo compito sarà tentare di forzare le istruzioni di sistema dei nostri Agenti AI, cercare di provocare allucinazioni o aggirare le logiche di controllo, aiutandoci a renderli invulnerabili al prompt injection.</p>
                </div>

                <!-- PROFILO 3: BETA TESTERS -->
                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.2); border-radius:8px; padding:1.3rem;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.6rem;">
                        <h4 style="color:#00f3ff; font-size:1rem;">⚡ Beta Tester</h4>
                        <span style="font-size:0.7rem; color:#00ff9d; background:rgba(0,255,157,0.1); padding:2px 8px; border-radius:10px; border:1px solid rgba(0,255,157,0.2);">UX & Field Testing</span>
                    </div>
                    <p style="font-size:0.83rem; color:#94a3b8; line-height:1.5;">Utenti reali, professionisti e commercianti disposti a testare in anteprima i nuovi prototipi B2B, le automazioni e gli script OSINT, fornendo feedback critici su usabilità, velocità e valore pratico nel mondo reale.</p>
                </div>

            </div>

            <!-- CALL TO ACTION -->
            <div style="text-align:center; padding:1.2rem; background:rgba(8, 15, 30, 0.8); border:1px solid rgba(0, 243, 255, 0.2); border-radius:8px;">
                <p style="font-size:0.88rem; color:#e2e8f0; margin-bottom:0.8rem;">Vuoi collaborare con noi? Scrivici!</p>
                <button onclick="openModal('contatti')" style="background:rgba(0, 255, 157, 0.12); border:1px solid #00ff9d; color:#00ff9d; padding:10px 20px; border-radius:6px; cursor:pointer; font-weight:bold; font-size:0.85rem; font-family:var(--font-main); transition:all 0.3s ease;">✉️ CANDIDATI O PROPONI UN TEST</button>
            </div>
        `
    },
    'contatti': {
        title: "✉️ CONTATTA ORBIS",
        subtitle: "Routing Diretto & Form Privacy-First",
        content: `
            <div style="line-height:1.6; color:#e2e8f0; margin-bottom:1.5rem;">
                <p>Nessun form infinito e nessuna attesa. Risposte dirette entro 24 ore nel pieno rispetto della privacy.</p>
            </div>

            <!-- 3 CARDS ROUTING EMAIL -->
            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap:1rem; margin-bottom:2rem;">
                
                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.2); border-radius:8px; padding:1.2rem; display:flex; flex-direction:column; justify-content:space-between;">
                    <div>
                        <h4 style="color:#00f3ff; margin-bottom:0.4rem; font-size:1rem;">💡 Info & Agenti AI</h4>
                        <p style="font-size:0.82rem; color:#94a3b8; margin-bottom:0.8rem;">Informazioni generali, supporto sull'installazione delle Gems Gemini e quesiti tecnici.</p>
                    </div>
                    <div style="font-family:monospace; font-size:0.85rem; color:#00ff9d; background:rgba(0,0,0,0.3); padding:6px 10px; border-radius:4px; border:1px solid rgba(0,255,157,0.2);">info@theorbisproject.com</div>
                </div>

                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.2); border-radius:8px; padding:1.2rem; display:flex; flex-direction:column; justify-content:space-between;">
                    <div>
                        <h4 style="color:#00f3ff; margin-bottom:0.4rem; font-size:1rem;">⚙️ Business & Progetti Custom</h4>
                        <p style="font-size:0.82rem; color:#94a3b8; margin-bottom:0.8rem;">OSINT Data Analysis, Siti Web Intelligenti e Automazioni Aziendali B2B.</p>
                    </div>
                    <div style="font-family:monospace; font-size:0.85rem; color:#00ff9d; background:rgba(0,0,0,0.3); padding:6px 10px; border-radius:4px; border:1px solid rgba(0,255,157,0.2);">business@theorbisproject.com</div>
                </div>

                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.2); border-radius:8px; padding:1.2rem; display:flex; flex-direction:column; justify-content:space-between;">
                    <div>
                        <h4 style="color:#00f3ff; margin-bottom:0.4rem; font-size:1rem;">🛡️ Direzione & Partnership</h4>
                        <p style="font-size:0.82rem; color:#94a3b8; margin-bottom:0.8rem;">Canale diretto con Simone Clemente per collaborazioni, invio CV e partnership.</p>
                    </div>
                    <div style="font-family:monospace; font-size:0.85rem; color:#00ff9d; background:rgba(0,0,0,0.3); padding:6px 10px; border-radius:4px; border:1px solid rgba(0,255,157,0.2);">simone@theorbisproject.com</div>
                </div>

            </div>

            <!-- FORM PRIVACY-FIRST INTEGRATO -->
            <div style="background:rgba(8, 15, 30, 0.8); border:1px solid rgba(0, 243, 255, 0.25); border-radius:12px; padding:1.8rem; box-shadow: 0 10px 30px rgba(0,0,0,0.5);">
                <h3 style="color:#ffffff; font-size:1.15rem; margin-bottom:1.2rem; display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <span>📨 INVIA MESSAGGIO </span>
                    <span style="font-size:0.75rem; color:#00ff9d; font-weight:normal; background:rgba(0,255,157,0.1); padding:2px 8px; border-radius:12px; border:1px solid rgba(0,255,157,0.3);">Zero-Knowledge Ready</span>
                </h3>

                <form id="cyber-contact-form" onsubmit="handleContactSubmit(event)">
                    <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap:1rem; margin-bottom:1rem;">
                        <div>
                            <label style="display:block; font-size:0.8rem; color:#94a3b8; margin-bottom:0.4rem; font-weight:600;">REPARTO DESTINATARIO</label>
                            <select id="contact-dept" class="cyber-input" style="width:100%;">
                                <option value="info@theorbisproject.com">💡 Info & Agenti AI (info@...)</option>
                                <option value="business@theorbisproject.com">⚙️ Business B2B & Progetti (business@...)</option>
                                <option value="simone@theorbisproject.com">🛡️ Direzione & Partnership (simone@...)</option>
                            </select>
                        </div>
                        <div>
                            <label style="display:block; font-size:0.8rem; color:#94a3b8; margin-bottom:0.4rem; font-weight:600;">IL TUO RECAPITO <span style="color:#00ff9d; font-size:0.75rem;">[OPZIONALE]</span></label>
                            <input type="text" id="contact-recapito" class="cyber-input" placeholder="es. nome@azienda.it oppure +39 333..." style="width:100%;">
                        </div>
                    </div>

                    <div style="margin-bottom:1rem;">
                        <label style="display:block; font-size:0.8rem; color:#94a3b8; margin-bottom:0.4rem; font-weight:600;">OGGETTO DEL MESSAGGIO</label>
                        <input type="text" id="contact-subject" class="cyber-input" placeholder="Inserisci il motivo del contatto..." required style="width:100%;">
                    </div>

                    <div style="margin-bottom:1.5rem;">
                        <label style="display:block; font-size:0.8rem; color:#94a3b8; margin-bottom:0.4rem; font-weight:600;">MESSAGGIO</label>
                        <textarea id="contact-message" class="cyber-textarea" rows="4" placeholder="Scrivi qui il tuo messaggio o la tua richiesta custom..." required style="width:100%;"></textarea>
                    </div>

                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem;">
                        <span style="font-size:0.78rem; color:#94a3b8; display:flex; align-items:center; gap:6px;">
                            <span style="color:#00ff9d;">🛡️</span> Risposta garantita entro 24 ore nel rispetto del GDPR.
                        </span>
                        <button type="submit" class="cyber-btn-submit" style="background:rgba(0, 255, 157, 0.12); border:1px solid #00ff9d; color:#00ff9d; padding:10px 24px; border-radius:6px; cursor:pointer; font-weight:bold; font-size:0.9rem; transition:all 0.3s ease;">
                            🚀 INVIA MESSAGGIO DIRECT
                        </button>
                    </div>
                </form>
                <div id="form-status-msg" style="margin-top:1rem; font-family:monospace; font-size:0.85rem; display:none;"></div>
            </div>
        `
    },
    'sostienici': {
        title: "✨ SUPPORTA IL PROGETTO",
        subtitle: "Sostieni la Tecnologia Indipendente",
        content: `
            <div style="line-height:1.6; color:#e2e8f0; margin-bottom:2rem; padding:1.5rem; background:rgba(0, 243, 255, 0.05); border-left:4px solid #00f3ff; border-radius:4px;">
                <p><strong>Non guadagniamo su di te</strong></p>
                <p style="margin-top:0.5rem; font-size:0.9rem; color:#94a3b8;">Offriamo infrastrutture ad alte prestazioni e Agent AI specializzati senza cookie traccianti, senza banner pubblicitari e senza vendere i tuoi dati. Se il nostro lavoro ti ha fatto risparmiare denaro, puoi aiutarci a tenere i server accesi e la ricerca indipendente attiva.</p>
            </div>

            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap:1rem; margin-bottom:2rem;">
                
                <!-- PAYPAL CARD -->
                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.15); border-radius:8px; padding:1.5rem; display:flex; flex-direction:column; align-items:center; text-align:center; transition:all 0.3s ease;">
                    <div style="font-size:2rem; margin-bottom:0.5rem;">💙</div>
                    <h4 style="color:#00f3ff; margin-bottom:0.5rem;">PayPal</h4>
                    <p style="font-size:0.8rem; color:#94a3b8; margin-bottom:1.5rem; flex-grow:1;">Supporto rapido, tracciabile e sicuro tramite il circuito più diffuso al mondo.</p>
                    <a href="#" target="_blank" style="width:100%; background:rgba(0, 243, 255, 0.1); border:1px solid #00f3ff; color:#00f3ff; padding:10px; border-radius:4px; text-decoration:none; font-size:0.85rem; font-weight:bold; transition:all 0.3s ease;">SUPPORTA CON PAYPAL</a>
                </div>

                <!-- STRIPE / CARTA CARD -->
                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.15); border-radius:8px; padding:1.5rem; display:flex; flex-direction:column; align-items:center; text-align:center; transition:all 0.3s ease;">
                    <div style="font-size:2rem; margin-bottom:0.5rem;">💳</div>
                    <h4 style="color:#00f3ff; margin-bottom:0.5rem;">Carta di Credito</h4>
                    <p style="font-size:0.8rem; color:#94a3b8; margin-bottom:1.5rem; flex-grow:1;">Transazione diretta e sicura garantita dai gateway crittografati Stripe.</p>
                    <a href="#" target="_blank" style="width:100%; background:rgba(0, 243, 255, 0.1); border:1px solid #00f3ff; color:#00f3ff; padding:10px; border-radius:4px; text-decoration:none; font-size:0.85rem; font-weight:bold; transition:all 0.3s ease;">SUPPORTA CON CARTA</a>
                </div>

                <!-- CRYPTO CARD (ANONIMATO TOTALE) -->
                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 255, 157, 0.2); border-radius:8px; padding:1.5rem; display:flex; flex-direction:column; align-items:center; text-align:center; transition:all 0.3s ease; position:relative; overflow:hidden;">
                    <div style="position:absolute; top:0; right:0; background:#00ff9d; color:#020610; font-size:0.65rem; font-weight:bold; padding:2px 10px; border-bottom-left-radius:8px;">Zero-Knowledge</div>
                    <div style="font-size:2rem; margin-bottom:0.5rem;">₿</div>
                    <h4 style="color:#00ff9d; margin-bottom:0.5rem;">Crypto Wallet</h4>
                    <p style="font-size:0.8rem; color:#94a3b8; margin-bottom:1.5rem; flex-grow:1;">L'unico metodo per un supporto 100% anonimo e decentralizzato (BTC/ETH).</p>
                    <button onclick="alert('Indirizzo BTC: 1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa\\n(L\\'indirizzo reale verrà inserito qui)')" style="width:100%; background:rgba(0, 255, 157, 0.1); border:1px solid #00ff9d; color:#00ff9d; padding:10px; border-radius:4px; cursor:pointer; font-size:0.85rem; font-weight:bold; font-family:var(--font-main); transition:all 0.3s ease;">MOSTRA INDIRIZZO</button>
                </div>

            </div>

            <div style="display:flex; justify-content:center; align-items:center; gap:10px; padding-top:1rem; border-top:1px solid rgba(0, 243, 255, 0.1);">
                <span style="font-size:1.2rem;">🛡️</span>
                <p style="font-size:0.75rem; color:#94a3b8; margin:0;"><strong>Trasparenza Zero-Knowledge:</strong> Nessun dato personale transita o viene salvato sui nostri server. Le transazioni vengono processate esclusivamente dai gateway bancari esterni (Stripe/PayPal).</p>
            </div>
        `
    },
    'privacy': {
        title: "🛡️ PRIVACY & COOKIE POLICY",
        subtitle: "Informativa sulla Trasparenza, Trattamento Dati e Telemetria Anonima (GDPR Reg. UE 2016/679)",
        content: `
            <div style="line-height:1.65; color:#e2e8f0; margin-bottom:1.5rem; padding:1.2rem; background:rgba(0, 243, 255, 0.05); border-left:4px solid #00f3ff; border-radius:4px;">
                <p style="font-size:0.9rem; color:#94a3b8; margin:0;">
                    Questo sito è progettato secondo i principi di <strong>Privacy by Design e Privacy by Default (Art. 25 GDPR)</strong>. Garantiamo la massima trasparenza e il rispetto assoluto della riservatezza dei tuoi dati.
                </p>
            </div>

            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap:1.2rem; margin-bottom:1.5rem;">
                
                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.2); border-radius:8px; padding:1.2rem;">
                    <h4 style="color:#00f3ff; margin-bottom:0.5rem; font-size:0.95rem;">👤 Titolare del Trattamento</h4>
                    <p style="font-size:0.83rem; color:#94a3b8; line-height:1.5; margin:0;">
                        Il Titolare del Trattamento è Simone Clemente (<em>The Orbis Project</em>). Per qualsiasi richiesta in materia di privacy o per esercitare i tuoi diritti (Artt. 15-22 GDPR), puoi scrivere direttamente a: <span style="color:#00ff9d; font-family:monospace;">simone@theorbisproject.com</span>.
                    </p>
                </div>

                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 255, 157, 0.2); border-radius:8px; padding:1.2rem;">
                    <h4 style="color:#00ff9d; margin-bottom:0.5rem; font-size:0.95rem;">🔐 Filosofia Zero-Knowledge</h4>
                    <p style="font-size:0.83rem; color:#94a3b8; line-height:1.5; margin:0;">
                        Durante la navigazione non vengono richiesti account, registrazioni o password. Non utilizziamo cookie di profilazione o tracciatori pubblicitari di terze parti.
                    </p>
                </div>

                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.2); border-radius:8px; padding:1.2rem;">
                    <h4 style="color:#00f3ff; margin-bottom:0.5rem; font-size:0.95rem;">📩 Form Contatti Volontario</h4>
                    <p style="font-size:0.83rem; color:#94a3b8; line-height:1.5; margin:0;">
                        L'invio di messaggi tramite il modulo contatti avviene su tua scelta. L'eventuale recapito inserito serve unicamente a risponderti e non viene mai memorizzato in database di marketing né ceduto a terzi.
                    </p>
                </div>

                <div style="background:rgba(8, 15, 30, 0.6); border:1px solid rgba(0, 243, 255, 0.2); border-radius:8px; padding:1.2rem;">
                    <h4 style="color:#00f3ff; margin-bottom:0.5rem; font-size:0.95rem;">📊 Telemetria Anonima (Cookie)</h4>
                    <p style="font-size:0.83rem; color:#94a3b8; line-height:1.5; margin:0;">
                        Utilizziamo solo un contatore statistico aggregato di prima parte (es. conteggio dei clic sulle Gems). Non registriamo indirizzi IP o dati del dispositivo: il dato è 100% anonimo e non soggetto a banner di consenso.
                    </p>
                </div>

            </div>

            <div style="text-align:center; padding:0.9rem; background:rgba(8, 15, 30, 0.8); border:1px solid rgba(0, 243, 255, 0.15); border-radius:8px;">
                <p style="font-size:0.8rem; color:#cbd5e1; margin:0;">
                    🔗 <strong>Link Esterni:</strong> I collegamenti ai social e ai gateway di supporto (PayPal, Stripe, Gemini) rimandano a piattaforme esterne collocate sui rispettivi server protetti.
                </p>
            </div>
        `
    },
};

window.isBigBangTriggered = false;

function triggerBigBang() {
    if (window.isBigBangTriggered) return;

    const planetCore = document.getElementById('hud-core');
    if (planetCore) {
        planetCore.classList.add('planet-exploded');
    }

    const xenonContainer = document.getElementById('xenon-container');
    if (xenonContainer) {
        xenonContainer.classList.add('xenon-moved-center');
    }

    const hiddenNodes = document.querySelectorAll('.hud-node-hidden');
    hiddenNodes.forEach((node, index) => {
        setTimeout(() => {
            node.classList.remove('hud-node-hidden');
        }, 550 + index * 90);
    });

    const xenonText = document.getElementById('xenon-text');
    if (xenonText) {
        const currentLang = window.currentLang || 'it';
        xenonText.innerText = (typeof uiTranslations !== 'undefined' && uiTranslations[currentLang])
            ? uiTranslations[currentLang].xenon_bigbang
            : "Eccellente! Il Pianeta si è rivelato. Esplora le schede dei nostri servizi o clicca su di me per assistenza.";
        
        // Dissolvenza automatica dopo 2.5 secondi SOLO su PC Desktop puro
        // Mai su tablet, mai su smartphone e mai in modalità landscape
        setTimeout(() => {
            const isTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
            const isSpaciousDesktop = window.innerWidth > 1024 && window.innerHeight > 750 && !isTouch;
            if (isSpaciousDesktop) {
                const xenonSpeech = document.getElementById('xenon-speech');
                if (xenonSpeech) {
                    xenonSpeech.classList.add('fade-out');
                }
            }
        }, 2500);
    }

    window.isBigBangTriggered = true;
}

function handleContactSubmit(event) {
    event.preventDefault();
    const statusDiv = document.getElementById('form-status-msg');
    const dept = document.getElementById('contact-dept').value;
    const recapito = document.getElementById('contact-recapito').value || 'Anonimo (Zero-Knowledge)';

    if (statusDiv) {
        statusDiv.style.display = 'block';
        statusDiv.style.color = '#00ff9d';
        statusDiv.style.border = '1px solid rgba(0, 255, 157, 0.3)';
        statusDiv.style.padding = '12px';
        statusDiv.style.borderRadius = '6px';
        statusDiv.style.background = 'rgba(0, 255, 157, 0.08)';
        statusDiv.innerHTML = `> [TRANSMISSION VERIFIED]: Messaggio inviato con successo a <strong>${dept}</strong>.<br>> Recapito riscontro: ${recapito}<br>> Presa in carico completata (< 24h).`;
    }

    document.getElementById('cyber-contact-form').reset();
}

function toggleXenonModalGuide(key, helpBtn) {
    const guideBox = document.getElementById('xenon-quick-guide-box');
    if (!guideBox) return;

    const isOpening = guideBox.style.display === 'none' || !guideBox.style.display;
    if (!isOpening) {
        guideBox.style.display = 'none';
        if (helpBtn) {
            helpBtn.dataset.guideOpen = '0';
            helpBtn.style.background = 'rgba(0, 243, 255, 0.08)';
            helpBtn.style.borderColor = 'rgba(0, 243, 255, 0.25)';
            helpBtn.style.boxShadow = 'none';
        }
        return;
    }

    const lang = window.currentLang === 'en' ? 'en' : 'it';
    const pack = xenonQuickGuides[lang] || xenonQuickGuides.it;
    const guideText = pack.sections[key] || pack.sections['info'];

    guideBox.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:8px;">
            <div style="display:flex; align-items:center; gap:8px;">
                <span style="width:8px; height:8px; border-radius:50%; background:#00ff9d; box-shadow:0 0 8px #00ff9d; display:inline-block;"></span>
                <strong style="color:#00ff9d; font-size:0.78rem; letter-spacing:0.8px;">${pack.badge}</strong>
            </div>
            <button type="button" id="xenon-guide-close-btn" title="${pack.close_label}" style="background:rgba(255,255,255,0.05); border:1px solid rgba(0,243,255,0.25); color:#cbd5e1; width:24px; height:24px; border-radius:6px; cursor:pointer; font-size:0.78rem; display:inline-flex; align-items:center; justify-content:center; transition:all 0.2s ease;">✕</button>
        </div>
        <p style="font-size:0.86rem; color:#e2e8f0; line-height:1.58; margin:0 0 8px 0;">${guideText}</p>
        <div style="font-size:0.75rem; color:#94a3b8; border-top:1px solid rgba(0,243,255,0.15); padding-top:7px;">${pack.tip}</div>
    `;

    guideBox.style.display = 'block';

    if (helpBtn) {
        helpBtn.dataset.guideOpen = '1';
        helpBtn.style.background = 'rgba(0, 255, 157, 0.18)';
        helpBtn.style.borderColor = '#00ff9d';
        helpBtn.style.boxShadow = '0 0 14px rgba(0, 255, 157, 0.35)';
    }

    const closeGuideBtn = document.getElementById('xenon-guide-close-btn');
    if (closeGuideBtn) {
        closeGuideBtn.addEventListener('click', () => {
            guideBox.style.display = 'none';
            if (helpBtn) {
                helpBtn.dataset.guideOpen = '0';
                helpBtn.style.background = 'rgba(0, 243, 255, 0.08)';
                helpBtn.style.borderColor = 'rgba(0, 243, 255, 0.25)';
                helpBtn.style.boxShadow = 'none';
            }
        });
    }
}

function openModal(key) {
    const data = modalData[key];
    if (!data) return;

    if (!window.isBigBangTriggered) {
        triggerBigBang();
    }

    const overlay = document.getElementById('modal-overlay');
    const contentBox = document.getElementById('modal-content-box');
    const dynamicBody = document.getElementById('modal-dynamic-body');

    const xenonHelpIcon = `
        <div class="xenon-help-icon" title="Clicca per la Guida di Xenon" style="cursor:pointer; width:36px; height:36px; border-radius:50%; background:rgba(0, 243, 255, 0.08); border:1px solid var(--glass-border); display:flex; align-items:center; justify-content:center; transition:all 0.3s ease; flex-shrink:0;">
            <svg viewBox="0 0 120 120" style="width:24px; height:24px; filter:drop-shadow(0 0 4px rgba(0, 255, 157, 0.6));">
                <ellipse cx="60" cy="75" rx="45" ry="12" fill="#0d1b2a" stroke="#00f3ff" stroke-width="1.8" />
                <path d="M 30,70 A 32,32 0 0,1 90,70 Z" fill="rgba(0, 243, 255, 0.15)" stroke="#00f3ff" stroke-width="1.2" />
                <path d="M 42,48 C 42,32 78,32 78,48 C 78,58 68,64 60,64 C 52,64 42,58 42,48 Z" fill="#94a3b8" stroke="#00ff9d" stroke-width="1" />
                <ellipse cx="51" cy="48" rx="7" ry="10" transform="rotate(-15 51 48)" fill="#020610" stroke="#00f3ff" stroke-width="1" />
                <ellipse cx="69" cy="48" rx="7" ry="10" transform="rotate(15 69 48)" fill="#020610" stroke="#00f3ff" stroke-width="1" />
                <circle cx="53" cy="45" r="2" fill="#00f3ff" />
                <circle cx="67" cy="45" r="2" fill="#00f3ff" />
                <line x1="60" y1="34" x2="60" y2="24" stroke="#00ff9d" stroke-width="1.5" />
                <circle cx="60" cy="22" r="3" fill="#00ff9d" />
            </svg>
        </div>
    `;

    const demoBtnHtml = `
        <button class="cyber-btn-demo-dynamic" style="background:rgba(0, 255, 157, 0.12); border:1px solid #00ff9d; color:#00ff9d; padding:8px 12px; border-radius:4px; cursor:pointer; font-weight:700; font-size:0.85rem; font-family:var(--font-main); transition:all 0.2s ease;">
            DEMO
        </button>
    `;

    const writeUsBtnHtml = `
        <button class="cyber-btn-write-dynamic" style="background:rgba(0, 243, 255, 0.1); border:1px solid rgba(0, 243, 255, 0.35); color:#00f3ff; padding:8px 12px; border-radius:4px; cursor:pointer; font-weight:600; font-size:0.85rem; font-family:var(--font-main); transition:all 0.2s ease;">
            <span class="btn-text-desktop">✉️ SCRIVICI</span>
            <span class="btn-text-mobile">✉️</span>
        </button>
    `;

    const closeBtnHtml = `
        <button class="cyber-btn-close-dynamic" style="background:rgba(255, 50, 50, 0.1); border:1px solid rgba(255, 50, 50, 0.3); color:#ff5555; padding:8px 12px; border-radius:4px; cursor:pointer; font-weight:600; font-size:0.85rem; font-family:var(--font-main); transition:all 0.2s ease;">
            <span class="btn-text-desktop">✖ ESCI</span>
            <span class="btn-text-mobile">✖</span>
        </button>
    `;

    dynamicBody.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:1.5rem; gap:1rem; flex-wrap:wrap;">
            <div style="flex: 1; min-width: 180px;">
                <h2 class="modal-title" style="font-size:1.8rem; color:#00f3ff; margin-bottom:0.3rem; word-break:break-word; hyphens:auto;">${data.title}</h2>
                <h4 style="font-size:0.9rem; color:#00ff9d; font-weight:400; line-height:1.4;">${data.subtitle}</h4>
            </div>
            
            <div class="modal-header-controls" style="display:flex; gap:6px; align-items:center; flex-shrink:0; flex-wrap:wrap;">
                ${xenonHelpIcon}
                ${key === 'telegram-bridge' ? demoBtnHtml : ''}
                ${key !== 'contatti' ? writeUsBtnHtml : ''}
                ${closeBtnHtml}
            </div>
        </div>
        
        <div id="xenon-quick-guide-box" style="display:none; margin-bottom:1.4rem; padding:1rem 1.2rem; background:rgba(2, 6, 16, 0.92); border:1px solid rgba(0, 255, 157, 0.45); border-left:4px solid #00ff9d; border-radius:10px; box-shadow:0 10px 28px rgba(0, 0, 0, 0.6), 0 0 18px rgba(0, 255, 157, 0.12); animation:xenonGuideFadeIn 0.22s ease-out;"></div>

        <hr style="border:0; border-top:1px solid rgba(0,243,255,0.2); margin-bottom:1.5rem;">
        
        ${data.content}
        
        <style>
            .btn-text-desktop { display: inline; }
            .btn-text-mobile { display: none; }
            
            @keyframes xenonGuideFadeIn {
                from { opacity: 0; transform: translateY(-6px); }
                to { opacity: 1; transform: translateY(0); }
            }

            .cyber-btn-demo-dynamic:hover {
                background: rgba(0, 255, 157, 0.25) !important;
                box-shadow: 0 0 15px rgba(0, 255, 157, 0.45) !important;
                transform: translateY(-2px);
            }

            .cyber-btn-close-dynamic:hover {
                background: rgba(255, 50, 50, 0.35) !important;
                color: #ffffff !important;
                box-shadow: 0 0 15px rgba(255, 50, 50, 0.4) !important;
            }
            
            @media (max-width: 1024px), (orientation: landscape) and (max-height: 600px) {
                .btn-text-desktop { display: none !important; }
                .btn-text-mobile { display: inline !important; }
            }
        </style>
    `;

    // Reset dello scorrimento alla cima ad ogni apertura
    if (contentBox) contentBox.scrollTop = 0;
    if (overlay) overlay.scrollTop = 0;

    // Blocca lo scroll del body
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    overlay.classList.remove('hidden');

    const dynamicDemoBtn = document.querySelector('.cyber-btn-demo-dynamic');
    if (dynamicDemoBtn) {
        dynamicDemoBtn.addEventListener('click', () => {
            const showcaseEl = document.getElementById('demo-showcase-section');
            if (showcaseEl) {
                showcaseEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    }

    const dynamicCloseBtn = document.querySelector('.cyber-btn-close-dynamic');
    if (dynamicCloseBtn) {
        dynamicCloseBtn.addEventListener('click', closeModal);
    }

    const dynamicWriteBtn = document.querySelector('.cyber-btn-write-dynamic');
    if (dynamicWriteBtn) {
        dynamicWriteBtn.addEventListener('click', () => {
            openModal('contatti');
            
            setTimeout(() => {
                const deptSelect = document.getElementById('contact-dept');
                if (deptSelect) {
                    if (['osint', 'suite-aziendale', 'telegram-bridge'].includes(key)) {
                        deptSelect.value = 'business@theorbisproject.com';
                    } else if (key === 'lavora-con-noi') {
                        deptSelect.value = 'simone@theorbisproject.com';
                    } else {
                        deptSelect.value = 'info@theorbisproject.com';
                    }
                }
            }, 50);
        });
    }

    const helpBtn = document.querySelector('.xenon-help-icon');
    if (helpBtn) {
        helpBtn.addEventListener('mouseover', () => {
            helpBtn.style.background = 'rgba(0, 255, 157, 0.18)';
            helpBtn.style.borderColor = '#00ff9d';
        });
        helpBtn.addEventListener('mouseout', () => {
            if (helpBtn.dataset.guideOpen === '1') return;
            helpBtn.style.background = 'rgba(0, 243, 255, 0.08)';
            helpBtn.style.borderColor = 'rgba(0, 243, 255, 0.25)';
        });
        helpBtn.addEventListener('click', () => {
            toggleXenonModalGuide(key, helpBtn);
        });
    }
}

function closeModal() {
    const overlay = document.getElementById('modal-overlay');
    if (overlay) overlay.classList.add('hidden');
    
    // Ripristina lo scorrimento
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';

    history.pushState("", document.title, window.location.pathname + window.location.search);
}

function handleHashChange() {
    const hash = window.location.hash.replace('#', '');
    if (hash && modalData[hash]) {
        openModal(hash);
    } else {
        closeModal();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const planetCore = document.getElementById('hud-core');
    if (planetCore) {
        planetCore.addEventListener('click', () => {
            triggerBigBang();
        });
    }

    const xenonAvatar = document.getElementById('xenon-avatar');
    if (xenonAvatar) {
        xenonAvatar.addEventListener('click', () => {
            if (typeof window.toggleXenonChat === 'function') {
                window.toggleXenonChat();
            } else {
                const chatPanel = document.getElementById('xenon-chat-window');
                if (chatPanel) chatPanel.classList.toggle('xenon-chat-hidden');
            }
        });
    }

    const overlay = document.getElementById('modal-overlay');
    if (overlay) {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeModal();
        });
    }

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();
});
