(() => {
  const plane = document.getElementById("plane");
  const flyBtn = document.getElementById("flyBtn");
  const flightStatus = document.getElementById("flightStatus");
  const boardingPass = document.getElementById("boardingPass");
  const loveBtn = document.getElementById("loveBtn");
  const loveCount = document.getElementById("loveCount");
  const surpriseBtn = document.getElementById("surpriseBtn");
  const heartRain = document.getElementById("heartRain");
  const reasonList = document.getElementById("reasonList");
  const flightPath = document.getElementById("flightPath");
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  const musicBtn = document.getElementById("musicBtn");
  const musicIcon = document.getElementById("musicIcon");
  const musicSub = document.getElementById("musicSub");
  const musicProgress = document.getElementById("musicProgress");
  const quoteText = document.getElementById("quoteText");
  const quoteDots = document.getElementById("quoteDots");
  const nextQuote = document.getElementById("nextQuote");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const quizResult = document.getElementById("quizResult");

  /* ---------- Mobile nav ---------- */
  navToggle?.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    navToggle.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  mainNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      navToggle?.classList.remove("open");
      navToggle?.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- Plane ---------- */
  if (plane) {
    plane.innerHTML = `
      <g transform="translate(-16 -8)">
        <path d="M0 12 L26 8 L34 6 L26 11 L14 22 L10 20 L18 11 L6 13 L1 17 Z" fill="#2a1c1a"/>
        <circle cx="30" cy="7.5" r="2.3" fill="#e85a6b"/>
      </g>
    `;
  }

  function placePlane(distanceRatio) {
    if (!plane || !flightPath) return;
    const length = flightPath.getTotalLength();
    const point = flightPath.getPointAtLength(length * distanceRatio);
    const ahead = flightPath.getPointAtLength(Math.min(length, length * distanceRatio + 2));
    const angle = (Math.atan2(ahead.y - point.y, ahead.x - point.x) * 180) / Math.PI;
    plane.setAttribute("transform", `translate(${point.x} ${point.y}) rotate(${angle})`);
  }

  placePlane(0);

  let flying = false;
  flyBtn?.addEventListener("click", () => {
    if (!plane || !flightPath || flying) return;
    flying = true;
    boardingPass?.classList.remove("show");
    flightStatus.textContent = "Takeoff… Ariana leaves Switzerland.";

    const duration = 4500;
    const start = performance.now();

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      placePlane(eased);

      if (t > 0.35 && t < 0.42) {
        flightStatus.textContent = "Over the Mediterranean… heading to my heart.";
      }

      if (t < 1) {
        requestAnimationFrame(tick);
      } else {
        flightStatus.textContent = "Landing in Morocco. Welcome home, my love.";
        boardingPass?.classList.add("show");
        rainHearts(28);
        flying = false;
      }
    };

    requestAnimationFrame(tick);
  });

  /* ---------- Love counter ---------- */
  let loves = Number(localStorage.getItem("arianaLoves") || 0);
  const renderLoves = () => {
    if (!loveCount) return;
    loveCount.textContent = String(loves);
    loveCount.classList.remove("pop");
    void loveCount.offsetWidth;
    loveCount.classList.add("pop");
  };
  renderLoves();

  loveBtn?.addEventListener("click", () => {
    loves += 1;
    localStorage.setItem("arianaLoves", String(loves));
    renderLoves();
    spawnHeartNear(loveBtn);
    if (loves % 10 === 0) rainHearts(16);
  });

  surpriseBtn?.addEventListener("click", () => rainHearts(40));

  function rainHearts(amount = 20) {
    if (!heartRain) return;
    for (let i = 0; i < amount; i += 1) {
      const heart = document.createElement("span");
      heart.className = "falling-heart";
      heart.textContent = Math.random() > 0.5 ? "♡" : "♥";
      heart.style.left = `${Math.random() * 100}%`;
      heart.style.animationDuration = `${2.2 + Math.random() * 2.8}s`;
      heart.style.fontSize = `${0.9 + Math.random() * 1.3}rem`;
      heart.style.color = Math.random() > 0.45 ? "#e85a6b" : "#c43b55";
      heartRain.appendChild(heart);
      window.setTimeout(() => heart.remove(), 5200);
    }
  }

  function spawnHeartNear(el) {
    if (!heartRain || !el) return;
    const rect = el.getBoundingClientRect();
    const heart = document.createElement("span");
    heart.className = "falling-heart";
    heart.textContent = "♥";
    heart.style.left = `${rect.left + rect.width / 2}px`;
    heart.style.top = `${rect.top}px`;
    heart.style.animationDuration = "1.6s";
    heartRain.appendChild(heart);
    window.setTimeout(() => heart.remove(), 1800);
  }

  /* ---------- Reasons reveal ---------- */
  if (reasonList) {
    const items = [...reasonList.querySelectorAll("li")];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    items.forEach((li, i) => {
      li.style.animationDelay = `${i * 0.08}s`;
      io.observe(li);
    });
  }

  /* ---------- Quotes ---------- */
  const quotes = [
    "“Distance is temporary. You are forever, inchaAllah.”",
    "“Switzerland has my girl. Morocco has my patience. Love has us both.”",
    "“I don’t just miss you — I prepare a home for you in my heart.”",
    "“Soon my wife. Already my favorite person.”",
    "“We chose halal, because our love deserves blessing.”",
    "“Your smile is my favorite notification.”",
  ];

  let quoteIndex = 0;
  const renderQuote = () => {
    if (!quoteText) return;
    quoteText.textContent = quotes[quoteIndex];
    if (quoteDots) {
      quoteDots.innerHTML = quotes
        .map((_, i) => `<span class="${i === quoteIndex ? "active" : ""}"></span>`)
        .join("");
    }
  };
  renderQuote();

  nextQuote?.addEventListener("click", () => {
    quoteIndex = (quoteIndex + 1) % quotes.length;
    renderQuote();
  });

  /* ---------- Photo lightbox ---------- */
  document.querySelectorAll(".photo-card").forEach((card) => {
    card.addEventListener("click", () => {
      const src = card.getAttribute("data-full");
      const caption = card.getAttribute("data-caption") || "";
      if (!src || !lightbox || !lightboxImg) return;
      lightboxImg.src = src;
      lightboxImg.alt = caption;
      if (lightboxCaption) lightboxCaption.textContent = caption;
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
  };

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  /* ---------- Quiz ---------- */
  let quizScore = 0;
  document.querySelectorAll(".quiz-item").forEach((item) => {
    item.addEventListener("click", () => {
      if (item.classList.contains("correct")) return;
      item.classList.add("correct");
      quizScore += 1;
      if (quizResult) {
        quizResult.textContent =
          quizScore === 4
            ? "Perfect score. Yes — she is coming, and it is love."
            : `True! (${quizScore}/4) Keep going.`;
      }
      if (quizScore === 4) rainHearts(20);
    });
  });

  /* ---------- Music player (music.mp3) ---------- */
  const loveAudio = document.getElementById("loveAudio");

  const updateMusicUI = (isPlaying) => {
    musicBtn?.classList.toggle("playing", isPlaying);
    if (musicIcon) musicIcon.textContent = isPlaying ? "❚❚" : "▶";
    if (musicSub) musicSub.textContent = isPlaying ? "Playing for Ariana…" : "Tap play";
  };

  loveAudio?.addEventListener("timeupdate", () => {
    if (!musicProgress || !loveAudio.duration) return;
    musicProgress.style.width = `${(loveAudio.currentTime / loveAudio.duration) * 100}%`;
  });

  loveAudio?.addEventListener("ended", () => updateMusicUI(false));
  loveAudio?.addEventListener("pause", () => {
    if (loveAudio.ended || loveAudio.paused) updateMusicUI(false);
  });

  musicBtn?.addEventListener("click", async () => {
    if (!loveAudio) return;
    try {
      if (loveAudio.paused) {
        await loveAudio.play();
        updateMusicUI(true);
      } else {
        loveAudio.pause();
        updateMusicUI(false);
      }
    } catch (err) {
      if (musicSub) musicSub.textContent = "Could not play music";
      console.error(err);
    }
  });

  window.setTimeout(() => rainHearts(8), 900);
})();
