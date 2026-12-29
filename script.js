/* =========================================================
   PERSONALIZE TUDO AQUI! (Basta editar os valores abaixo)
   ========================================================= */
const CONFIG = {
  // Identidade principal
  name: "Renan",
  monogram: "R",
  eyebrow: "Você está convidado para celebrar",
  envelopeEyebrow: "Você recebeu um convite especial",
  subtitle: "Uma noite especial",

  // Data e horário (formato ISO para a contagem regressiva e agenda)
  eventDateISO: "2027-01-30T09:00:00-03:00",
  eventDurationHours: 4,

  // Textos de exibição da data
  weekday: "Sábado",
  dateMain: "30 de Janeiro",
  yearTime: "2027 · 09h as 22h00",
  dateShort: "30 · 01 · 2027",
  dateFull: "Sábado, 30 de janeiro de 2027",
  timeLabel: "Recepção às 09h00",

  // Mensagem principal
  message:
    "Há momentos que ficam ainda mais inesquecíveis quando compartilhados com quem faz parte da nossa história. Venha celebrar este dia especial com muita alegria, boas risadas e ótimas lembranças.",
  signature: "— Com carinho, Renan",

  // Localização
  venue: "95 R. Djanira de Mora e Silva",
  address: "Campinas, São Paulo",
  // Se deixar vazio, o link abre uma busca automática pelo endereço acima
  googleMapsUrl: "",
  wazeUrl: "",

  

  // Confirmação de presença (WhatsApp com DDI + DDD + número, só dígitos)
  // Exemplo real: "5511999999999"
  whatsappNumber: "5519990063593",
  rsvpDeadline: "Confirme até 20/01/2027",

  

  // Sugestões de presentes e PIX
  gifts: [
    { icon: "🎉", label: "Club de Nuit" },
    { icon: "🎉", label: "ZAAD" },
    { icon: "🎉", label: "Vulcan Fell" },
    { icon: "🎉", label: "Club 6" },
    { icon: "🎉", label: "Malbec" },
    { icon: "🎉", label: "214" },
    { icon: "🎉", label: "The Blend" },

  ],
  pixKey: "368.703.928-54",

  // Música de fundo opcional: cole o link de um arquivo .mp3 ou deixe vazio
  // para usar uma melodia suave gerada automaticamente no navegador.
  musicUrl: "",
};

/* =========================================================
   APLICAÇÃO DA CONFIGURAÇÃO NO CONVITE
   ========================================================= */
function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function hydrateContent() {
  document.title = `Convite — ${CONFIG.name}`;
  setText("env-eyebrow", CONFIG.envelopeEyebrow);
  setText("env-letter-monogram", CONFIG.monogram);
  setText("env-letter-name", CONFIG.name);
  setText("env-letter-sub", CONFIG.dateShort);
  setText("env-seal-monogram", CONFIG.monogram);

  const openBtn = document.getElementById("open-envelope-btn");
  if (openBtn) {
    openBtn.setAttribute("aria-label", `Abrir convite de ${CONFIG.name}`);
  }

  setText("hero-monogram", CONFIG.monogram);
  setText("hero-eyebrow", CONFIG.eyebrow);
  setText("hero-name", CONFIG.name);
  setText("hero-subtitle", CONFIG.subtitle);
  setText("hero-weekday", CONFIG.weekday);
  setText("hero-date-main", CONFIG.dateMain);
  setText("hero-year-time", CONFIG.yearTime);

  setText("invite-message", CONFIG.message);
  setText("invite-signature", CONFIG.signature);

  setText("detail-date", CONFIG.dateFull);
  setText("detail-time", CONFIG.timeLabel);
  setText("detail-venue", CONFIG.venue);
  setText("detail-address", CONFIG.address);
  setText("detail-dresscode", CONFIG.dressCode);
  setText("detail-dresscode-note", CONFIG.dressCodeNote);

  setText("rsvp-deadline", CONFIG.rsvpDeadline);
  setText("loc-modal-venue", CONFIG.venue);
  setText("loc-modal-address", CONFIG.address);
  setText("pix-key-text", CONFIG.pixKey);
  setText("footer-monogram", CONFIG.monogram);

  // Links de mapas
  const encodedAddr = encodeURIComponent(`${CONFIG.venue}, ${CONFIG.address}`);
  const mapsLink = document.getElementById("link-google-maps");
  const wazeLink = document.getElementById("link-waze");
  if (mapsLink) {
    mapsLink.href =
      CONFIG.googleMapsUrl || `https://maps.app.goo.gl/sA8r3GRE5E9s74Wh7`;
  }
  if (wazeLink) {
    wazeLink.href =
      CONFIG.wazeUrl || `https://www.waze.com/en/live-map/directions/br/sp/r.-djanira-de-mora-e-silva,-95?place=ChIJlXiEg-HJyJQRK9Q0jafav2Y`;
  }

  // Timeline
  const timelineList = document.getElementById("timeline-list");
  if (timelineList) {
    timelineList.replaceChildren(
      ...CONFIG.schedule.map((item) => {
        const li = document.createElement("li");
        li.className = "timeline-item reveal";

        const time = document.createElement("span");
        time.className = "timeline-time";
        time.textContent = item.time;

        const dot = document.createElement("span");
        dot.className = "timeline-dot";
        dot.setAttribute("aria-hidden", "true");

        const content = document.createElement("div");
        content.className = "timeline-content";
        const h3 = document.createElement("h3");
        h3.textContent = item.title;
        const p = document.createElement("p");
        p.textContent = item.desc;
        content.append(h3, p);

        li.append(time, dot, content);
        return li;
      })
    );
  }

  // Sugestões de presentes
  const giftList = document.getElementById("gift-list");
  if (giftList) {
    giftList.replaceChildren(
      ...CONFIG.gifts.map((gift) => {
        const li = document.createElement("li");
        li.className = "gift-item";

        const icon = document.createElement("span");
        icon.className = "gift-item-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = gift.icon;

        const label = document.createElement("span");
        label.textContent = gift.label;

        li.append(icon, label);
        return li;
      })
    );
  }
}

/* =========================================================
   TOAST DE FEEDBACK
   ========================================================= */
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toast");
  const text = document.getElementById("toast-message");
  if (!toast || !text) return;

  text.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 3000);
}

async function copyText(text, successMessage) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMessage);
  } catch {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    temp.remove();
    showToast(successMessage);
  }
}

/* =========================================================
   ANIMAÇÃO DE ABERTURA DO ENVELOPE
   ========================================================= */
function setupEnvelope() {
  const screen = document.getElementById("envelope-screen");
  const wrapper = document.getElementById("envelope-wrapper");
  const openBtn = document.getElementById("open-envelope-btn");
  const invitation = document.getElementById("invitation-content");
  const musicToggle = document.getElementById("music-toggle");
  const replayBtn = document.getElementById("btn-replay-envelope");

  if (!screen || !wrapper || !openBtn || !invitation) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let isOpening = false;

  function revealInvitation(instant = false) {
    invitation.hidden = false;
    if (musicToggle) musicToggle.hidden = false;

    if (instant) {
      screen.hidden = true;
      screen.classList.remove("is-leaving");
      wrapper.classList.remove("is-open");
      return;
    }

    screen.classList.add("is-leaving");
    setTimeout(() => {
      screen.hidden = true;
      isOpening = false;
      window.scrollTo({ top: 0, behavior: "instant" });
      const title = document.getElementById("hero-name");
      if (title) {
        title.setAttribute("tabindex", "-1");
        title.focus({ preventScroll: true });
      }
    }, 660);
  }

  openBtn.addEventListener("click", () => {
    if (isOpening) return;
    isOpening = true;
    wrapper.classList.add("is-open");

    if (prefersReduced.matches) {
      revealInvitation(false);
    } else {
      setTimeout(() => revealInvitation(false), 1250);
    }
  });

  if (replayBtn) {
    replayBtn.addEventListener("click", () => {
      isOpening = false;
      wrapper.classList.remove("is-open");
      screen.classList.remove("is-leaving");
      screen.hidden = false;
      invitation.hidden = true;
      if (musicToggle) musicToggle.hidden = true;
      stopMusic();
      openBtn.focus({ preventScroll: true });
    });
  }

  // Permite abrir direto via ?aberto=1 se desejado
  if (new URLSearchParams(window.location.search).get("aberto") === "1") {
    revealInvitation(true);
  }
}

/* =========================================================
   CONTAGEM REGRESSIVA
   ========================================================= */
function setupCountdown() {
  const target = new Date(CONFIG.eventDateISO).getTime();
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minsEl = document.getElementById("cd-minutes");
  const secsEl = document.getElementById("cd-seconds");
  const statusEl = document.getElementById("countdown-status");

  if (!daysEl || !hoursEl || !minsEl || !secsEl || Number.isNaN(target)) return;

  const pad = (n) => String(n).padStart(2, "0");

  function tick() {
    const diff = target - Date.now();
    if (diff <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minsEl.textContent = "00";
      secsEl.textContent = "00";
      if (statusEl) {
        statusEl.textContent = "Chegou o grande dia!";
        statusEl.hidden = false;
      }
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minsEl.textContent = pad(mins);
    secsEl.textContent = pad(secs);
  }

  tick();
  setInterval(tick, 1000);
}

/* =========================================================
   FALLBACK DE ANIMAÇÃO DE ENTRADA NO SCROLL
   ========================================================= */
function setupScrollRevealFallback() {
  if (
    !CSS.supports("(animation-timeline: view()) and (animation-range: entry)") &&
    window.matchMedia("(prefers-reduced-motion: no-preference)").matches
  ) {
    const targets = document.querySelectorAll(".reveal");
    if (!targets.length) return;

    targets.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(24px)";
      el.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 }
    );

    targets.forEach((el) => observer.observe(el));
  }
}

/* =========================================================
   MODAIS (<dialog>) + FALLBACK DE SAÍDA TOP-LAYER (MWG)
   ========================================================= */
let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = "none";
  supportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay();
}

async function closeTopLayer(dialog) {
  if (!dialog.open) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute("data-closing", "");
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 1200)),
      ]);
    }
    if (!dialog.hasAttribute("data-closing")) return;
    dialog.removeAttribute("data-closing");
  }
  dialog.close();
}

function setupDialogs() {
  const dialogs = document.querySelectorAll("dialog.modal");

  // Intercepta Esc/cancel para animar a saída em todos os navegadores
  dialogs.forEach((dialog) => {
    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      closeTopLayer(dialog);
    });
    dialog.addEventListener("close", () => {
      dialog.returnValue = "";
    });
  });

  // Fallback light-dismiss para navegadores sem <dialog closedby="any">
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (e) => {
        pressedOutside = outside(e, dialog);
      });
      dialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && outside(e, dialog)) closeTopLayer(dialog);
      });
    });
  }

  // Botões de abrir
  const openMap = [
    ["btn-open-rsvp", "rsvp-dialog"],
    ["btn-open-location", "location-dialog"],
    ["btn-open-gifts", "gifts-dialog"],
  ];
  openMap.forEach(([btnId, dialogId]) => {
    const btn = document.getElementById(btnId);
    const dialog = document.getElementById(dialogId);
    if (btn && dialog) {
      btn.addEventListener("click", () => dialog.showModal());
    }
  });

  // Botões de fechar
  document.querySelectorAll("[data-close-dialog]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dialog = document.getElementById(btn.getAttribute("data-close-dialog"));
      if (dialog) closeTopLayer(dialog);
    });
  });

  // Copiar endereço & PIX
  const copyAddrBtn = document.getElementById("btn-copy-address");
  if (copyAddrBtn) {
    copyAddrBtn.addEventListener("click", () => {
      copyText(`${CONFIG.venue} — ${CONFIG.address}`, "Endereço copiado!");
    });
  }

  const copyPixBtn = document.getElementById("btn-copy-pix");
  if (copyPixBtn) {
    copyPixBtn.addEventListener("click", () => {
      copyText(CONFIG.pixKey, "Chave PIX copiada!");
    });
  }
}

/* =========================================================
   FORMULÁRIO RSVP (COM WHATSAPP)
   ========================================================= */
function setupRsvpForm() {
  const form = document.getElementById("rsvp-form");
  const dialog = document.getElementById("rsvp-dialog");
  const nameInput = document.getElementById("rsvp-name");
  const guestsField = document.getElementById("guests-field");
  const guestsSelect = document.getElementById("rsvp-guests");
  const noteInput = document.getElementById("rsvp-note");
  const errorBox = document.getElementById("rsvp-error");
  const submitBtn = document.getElementById("rsvp-submit-btn");

  if (!form || !dialog || !nameInput) return;

  form.querySelectorAll('input[name="attendance"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      const going = radio.value === "sim" && radio.checked;
      if (guestsField) guestsField.hidden = !going;
      if (submitBtn) {
        submitBtn.textContent = going
          ? "Enviar confirmação pelo WhatsApp"
          : "Avisar ausência pelo WhatsApp";
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const guestName = nameInput.value.trim();

    if (!guestName) {
      if (errorBox) {
        errorBox.textContent = "Por favor, digite seu nome antes de confirmar.";
        errorBox.hidden = false;
      }
      nameInput.focus();
      return;
    }

    if (errorBox) errorBox.hidden = true;

    const attendance =
      form.querySelector('input[name="attendance"]:checked')?.value || "sim";
    const guests = guestsSelect ? guestsSelect.value : "1";
    const note = noteInput ? noteInput.value.trim() : "";

    const lines = [
      `Olá! Aqui é *${guestName}*.`,
      attendance === "sim"
        ? `Confirmo minha presença no evento de *${CONFIG.name}*! (${guests} ${guests === "1" ? "pessoa" : "pessoas"})`
        : `Infelizmente não poderei comparecer ao evento de *${CONFIG.name}*, mas desejo muitas felicidades!`,
    ];
    if (note) lines.push(`Recado: ${note}`);

    const text = encodeURIComponent(lines.join("\n"));

    if (CONFIG.whatsappNumber) {
      const cleanPhone = CONFIG.whatsappNumber.replace(/\D/g, "");
      window.open(`https://wa.me/${cleanPhone}?text=${text}`, "_blank", "noopener,noreferrer");
      showToast("Abrindo WhatsApp para enviar sua confirmação!");
    } else {
      copyText(lines.join("\n"), "Prévia copiada! Configure o WhatsApp em script.js.");
    }

    form.reset();
    if (guestsField) guestsField.hidden = false;
    if (submitBtn) submitBtn.textContent = "Enviar confirmação pelo WhatsApp";
    closeTopLayer(dialog);
  });
}

/* =========================================================
   SALVAR NA AGENDA (.ICS)
   ========================================================= */
function setupCalendarDownload() {
  const btn = document.getElementById("btn-add-calendar");
  if (!btn) return;

  btn.addEventListener("click", () => {
    const start = new Date(CONFIG.eventDateISO);
    if (Number.isNaN(start.getTime())) {
      showToast("Configure uma data válida em script.js.");
      return;
    }
    const end = new Date(start.getTime() + CONFIG.eventDurationHours * 60 * 60 * 1000);
    const fmt = (d) =>
      d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Convite Digital//Renan//PT-BR",
      "BEGIN:VEVENT",
      `DTSTART:${fmt(start)}`,
      `DTEND:${fmt(end)}`,
      `SUMMARY:${CONFIG.subtitle} — ${CONFIG.name}`,
      `LOCATION:${CONFIG.venue}, ${CONFIG.address}`,
      `DESCRIPTION:${CONFIG.message.replace(/\n/g, " ")}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `convite-${CONFIG.name.toLowerCase().replace(/\s+/g, "-")}.ics`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast("Lembrete salvo! Abra o arquivo para adicionar à agenda.");
  });
}

/* =========================================================
   MÚSICA DE FUNDO OPCIONAL (MP3 OU MELODIA SUAVE WEB AUDIO)
   ========================================================= */
let audioEl = null;
let audioCtx = null;
let melodyTimer = null;
let isPlaying = false;

function stopMusic() {
  isPlaying = false;
  const btn = document.getElementById("music-toggle");
  if (btn) {
    btn.classList.remove("is-playing");
    btn.setAttribute("aria-label", "Tocar música de fundo");
  }
  if (audioEl) {
    audioEl.pause();
  }
  if (melodyTimer) {
    clearInterval(melodyTimer);
    melodyTimer = null;
  }
}

function playSynthMusicBox() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  if (!audioCtx) audioCtx = new AudioCtx();
  if (audioCtx.state === "suspended") audioCtx.resume();

  // Arpejo suave em Sol Maior (clima elegante de caixinha de música)
  const notes = [392.0, 493.88, 587.33, 739.99, 659.25, 493.88, 587.33, 783.99];
  let step = 0;

  const playNote = () => {
    if (!isPlaying || !audioCtx) return;
    const freq = notes[step % notes.length];
    step += 1;

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 1.6);
  };

  playNote();
  melodyTimer = setInterval(playNote, 900);
}

function setupMusicToggle() {
  const btn = document.getElementById("music-toggle");
  if (!btn) return;

  btn.addEventListener("click", () => {
    if (isPlaying) {
      stopMusic();
      return;
    }

    isPlaying = true;
    btn.classList.add("is-playing");
    btn.setAttribute("aria-label", "Pausar música de fundo");

    if (CONFIG.musicUrl) {
      if (!audioEl) {
        audioEl = new Audio(CONFIG.musicUrl);
        audioEl.loop = true;
        audioEl.volume = 0.55;
      }
      audioEl.play().catch(() => {
        showToast("Não foi possível tocar o áudio configurado.");
        stopMusic();
      });
    } else {
      playSynthMusicBox();
    }
  });
}

/* =========================================================
   INICIALIZAÇÃO
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  hydrateContent();
  setupEnvelope();
  setupCountdown();
  setupScrollRevealFallback();
  setupDialogs();
  setupRsvpForm();
  setupCalendarDownload();
  setupMusicToggle();
});
