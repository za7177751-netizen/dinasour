/* =====================================
   1. SCROLL REVEAL ANIMATIONS
===================================== */

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}


/* =====================================
   2. FINALE SURPRISE BUTTON
===================================== */

const surpriseBtn = document.getElementById("surpriseBtn");
const surpriseMessage = document.getElementById("surpriseMessage");
const finaleContent = document.querySelector(".finale-content");

if (surpriseBtn && surpriseMessage) {
  surpriseBtn.addEventListener("click", () => {
    surpriseMessage.classList.toggle("show");

    const isOpen = surpriseMessage.classList.contains("show");

    surpriseBtn.innerHTML = isOpen
      ? 'Close Surprise <span>♥</span>'
      : 'A little surprise <span>♥</span>';

    if (finaleContent) {
      finaleContent.classList.toggle("surprise-active", isOpen);
    }

    if (isOpen) {
      surpriseMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }
  });
}


/* =====================================
   3. BACKGROUND MUSIC
===================================== */

const music = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");

if (music && musicToggle) {
  musicToggle.addEventListener("click", async () => {
    try {
      if (music.paused) {
        await music.play();
        musicToggle.innerHTML = '♫ <span>Pause</span>';
      } else {
        music.pause();
        musicToggle.innerHTML = '♫ <span>Music</span>';
      }
    } catch (error) {
      musicToggle.innerHTML = '♫ <span>Try Again</span>';
      console.error("Music could not be played:", error);
    }
  });

  music.addEventListener("ended", () => {
    musicToggle.innerHTML = '♫ <span>Music</span>';
  });
}


/* =====================================
   4. FLOATING HEARTS
===================================== */

function createHeart() {
  // Avoid creating too many hearts.
  if (document.querySelectorAll(".floating-heart").length >= 8) {
    return;
  }

  const heart = document.createElement("span");

  heart.textContent = "♥";
  heart.className = "floating-heart";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (7 + Math.random() * 5) + "s";
  heart.style.fontSize = (12 + Math.random() * 15) + "px";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 12000);
}

setInterval(createHeart, 2500);


/* =====================================
   5. PHOTO GALLERY LIGHTBOX
===================================== */

const galleryImages = document.querySelectorAll(".gallery-item img");

if (galleryImages.length > 0) {
  const lightbox = document.createElement("div");

  lightbox.className = "lightbox";

  lightbox.innerHTML = `
    <button class="lightbox-close" aria-label="Close">&times;</button>
    <button class="lightbox-prev" aria-label="Previous image">&#10094;</button>
    <img class="lightbox-image" src="" alt="Memory">
    <button class="lightbox-next" aria-label="Next image">&#10095;</button>
    <p class="lightbox-count"></p>
  `;

  document.body.appendChild(lightbox);

  const lightboxImage = lightbox.querySelector(".lightbox-image");
  const closeBtn = lightbox.querySelector(".lightbox-close");
  const prevBtn = lightbox.querySelector(".lightbox-prev");
  const nextBtn = lightbox.querySelector(".lightbox-next");
  const countText = lightbox.querySelector(".lightbox-count");

  let currentImage = 0;

  function showImage(index) {
    currentImage = (index + galleryImages.length) % galleryImages.length;

    lightboxImage.src = galleryImages[currentImage].src;
    lightboxImage.alt = galleryImages[currentImage].alt || "Memory";

    countText.textContent =
      `${currentImage + 1} / ${galleryImages.length}`;
  }

  galleryImages.forEach((img, index) => {
    img.style.cursor = "pointer";

    img.addEventListener("click", () => {
      showImage(index);
      lightbox.classList.add("active");
      document.body.style.overflow = "hidden";
    });
  });

  function closeLightbox() {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
  }

  closeBtn.addEventListener("click", closeLightbox);

  nextBtn.addEventListener("click", () => {
    showImage(currentImage + 1);
  });

  prevBtn.addEventListener("click", () => {
    showImage(currentImage - 1);
  });

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowRight") showImage(currentImage + 1);
    if (event.key === "ArrowLeft") showImage(currentImage - 1);
  });
}


/* =====================================
   6. OPEN AND CLOSE LETTER
===================================== */

const openLetterBtn = document.getElementById("openLetter");
const letterPaper = document.getElementById("letterPaper");

if (openLetterBtn && letterPaper) {
  openLetterBtn.addEventListener("click", () => {
    letterPaper.classList.toggle("show");

    const isOpen = letterPaper.classList.contains("show");

    openLetterBtn.textContent = isOpen
      ? "Close Letter ♥"
      : "Open Your Letter ♥";

    if (isOpen) {
      letterPaper.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }
  });
}


/* =====================================
   7. LIVE DAYS COUNTER
===================================== */

// 26 July 2025
const startDate = new Date(2025, 6, 26);

function updateDaysCounter() {
  const counter = document.getElementById("daysCounter");

  if (!counter) return;

  const today = new Date();

  const startUTC = Date.UTC(
    startDate.getFullYear(),
    startDate.getMonth(),
    startDate.getDate()
  );

  const todayUTC = Date.UTC(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  const totalDays = Math.floor(
    (todayUTC - startUTC) / (1000 * 60 * 60 * 24)
  );

  counter.textContent = totalDays >= 0
    ? `${totalDays} Days`
    : "Not started yet";
}

updateDaysCounter();

setInterval(updateDaysCounter, 60000);


/* =====================================
   8. RECONCILIATION BUTTONS
===================================== */

const reconcileButtons = document.querySelectorAll(".reconcile-btn");
const reconcileResponse = document.getElementById("reconcileResponse");

if (reconcileResponse) {
  reconcileButtons.forEach((button) => {
    button.addEventListener("click", () => {
      reconcileResponse.textContent =
        button.dataset.message || "Thank you for reading my message.";

      reconcileResponse.classList.add("show");

      reconcileResponse.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    });
  });
}


/* =====================================
   9. SCROLL PROGRESS BAR
   10. BACK TO TOP BUTTON
===================================== */

const scrollProgress = document.getElementById("scrollProgress");
const backToTop = document.getElementById("backToTop");

function updateScrollProgress() {
  const scrollable =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress = scrollable > 0
    ? (window.scrollY / scrollable) * 100
    : 0;

  if (scrollProgress) {
    scrollProgress.style.width = progress + "%";
  }

  if (backToTop) {
    backToTop.classList.toggle("show", window.scrollY > 400);
  }
}

window.addEventListener("scroll", updateScrollProgress, {
  passive: true
});

updateScrollProgress();

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}


/* =====================================
   11. CUSTOM CURSOR GLOW
===================================== */

const cursorGlow = document.getElementById("cursorGlow");

if (
  cursorGlow &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches
) {
  document.addEventListener("mousemove", (event) => {
    cursorGlow.style.left = event.clientX + "px";
    cursorGlow.style.top = event.clientY + "px";
  });
}
/* =====================================
   12. AROOJ PASSWORD PROTECTION
===================================== */

const lockScreen = document.getElementById("lockScreen");
const dobPassword = document.getElementById("dobPassword");
const errorMessage = document.getElementById("errorMessage");

if (lockScreen && dobPassword) {

    // Website locked by default
    document.body.style.overflow = "hidden";

    window.unlockWebsite = function () {

        const enteredPassword = dobPassword.value.trim();

        // Correct date of birth
        if (enteredPassword === "09-07-2007") {

            errorMessage.textContent = "";

            lockScreen.classList.add("unlocking");

            setTimeout(() => {

                lockScreen.style.display = "none";

                document.body.style.overflow = "";

                updateScrollProgress();

            }, 1000);

        } else {

            errorMessage.textContent =
                "That's not the right date. Try again! ❤️";

            const card = lockScreen.querySelector(".lock-content");

            card.classList.remove("shake");

            void card.offsetWidth;

            card.classList.add("shake");

            dobPassword.value = "";

            dobPassword.focus();
        }
    };

    // Enter key support
    dobPassword.addEventListener("keydown", (event) => {

        if (event.key === "Enter") {
            window.unlockWebsite();
        }

    });
}