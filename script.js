document.addEventListener("DOMContentLoaded", () => {
    const gateOverlay = document.getElementById("gateOverlay");

    const revealElements = document.querySelectorAll(".reveal");

    const showVisibleElements = () => {
        revealElements.forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.96) {
                el.classList.add("is-visible");
            }
        });
    };

    if ("IntersectionObserver" in window && revealElements.length > 0) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.05,
                rootMargin: "0px 0px -10px 0px"
            }
        );

        revealElements.forEach((el) => observer.observe(el));
        window.addEventListener("scroll", showVisibleElements, { passive: true });
    } else {
        revealElements.forEach((el) => el.classList.add("is-visible"));
    }

    const prepareLetterReveal = () => {
        const targets = document.querySelectorAll(".couple-names .bride-name, .couple-names .groom-name");
        let globalIndex = 0;

        targets.forEach((el) => {
            if (el.dataset.lettersSplit === "true") return;
            const text = el.textContent;
            el.textContent = "";

            [...text].forEach((char) => {
                const span = document.createElement("span");
                span.className = "letter-reveal";
                span.textContent = char === " " ? "\u00A0" : char;
                span.style.animationDelay = `${0.9 + globalIndex * 0.12}s`;
                el.appendChild(span);
                globalIndex++;
            });

            el.dataset.lettersSplit = "true";
        });
    };

    if (gateOverlay) {
        document.body.classList.add("gate-locked");

        const triggerBlossomBurst = () => {
            const petalCount = 40;

            for (let i = 0; i < petalCount; i++) {
                const petal = document.createElement("div");
                petal.classList.add("burst-petal");
                if (i % 2 === 1) {
                    petal.classList.add("rose-petal");
                }

                const angle = (i / petalCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
                const distance = 110 + Math.random() * 270;
                const tx = Math.cos(angle) * distance;
                const ty = Math.sin(angle) * distance;
                const rot = Math.floor(Math.random() * 720 - 360);
                const size = 11 + Math.random() * 10;

                petal.style.width = `${size}px`;
                petal.style.height = `${size * 0.75}px`;
                petal.style.setProperty("--tx", `${tx}px`);
                petal.style.setProperty("--ty", `${ty}px`);
                petal.style.setProperty("--rot", `${rot}deg`);
                petal.style.animationDelay = `${Math.random() * 0.08}s`;

                document.body.appendChild(petal);

                setTimeout(() => {
                    petal.remove();
                }, 1450);
            }
        };

        const openInvitation = () => {
            if (gateOverlay.classList.contains("opened")) return;

            prepareLetterReveal();
            triggerBlossomBurst();

            gateOverlay.classList.add("opened");
            document.body.classList.remove("gate-locked");
            document.body.classList.add("gate-open");

            setTimeout(showVisibleElements, 500);

            setTimeout(() => {
                gateOverlay.remove();
            }, 1500);
        };

        gateOverlay.addEventListener("click", openInvitation);
        gateOverlay.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openInvitation();
            }
        });
    }
});

// Countdown Timer (Set to Dec 21, 2026 08:30:00)
const weddingDate = new Date("December 21, 2026 08:30:00").getTime();

const timer = setInterval(function () {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance < 0) {
        clearInterval(timer);
        document.getElementById("countdown").innerHTML =
            "<p style='color: var(--accent-light); font-size: 1.2rem;'>Alhamdulillah, the celebrations have begun!</p>";
        return;
    }

    document.getElementById("days").innerText = Math.floor(distance / (1000 * 60 * 60 * 24));
    document.getElementById("hours").innerText = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    document.getElementById("minutes").innerText = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    document.getElementById("seconds").innerText = Math.floor((distance % (1000 * 60)) / 1000);
}, 1000);

// Falling Cherry Blossom & Rose Petals
(function createPetals() {
    const container = document.getElementById("petalsContainer");
    if (!container) return;

    const isMobile = window.innerWidth < 600;
    const petalCount = isMobile ? 16 : 28;

    for (let i = 0; i < petalCount; i++) {
        const petal = document.createElement("span");
        petal.className = "petal";
        if (i % 2 === 1) {
            petal.classList.add("rose-petal");
        }

        const size = Math.random() * 8 + 10;
        const leftPos = Math.random() * 100;
        const fallDuration = Math.random() * 6 + 7;
        const swayDuration = Math.random() * 3 + 2.5;
        const delay = -(Math.random() * fallDuration);

        petal.style.width = `${size}px`;
        petal.style.height = `${size * 0.75}px`;
        petal.style.left = `${leftPos}%`;
        petal.style.animationDuration = `${fallDuration}s, ${swayDuration}s`;
        petal.style.animationDelay = `${delay}s, ${delay}s`;

        container.appendChild(petal);
    }
})();

// Subtle downward drift on couple names while scrolling
(function coupleScrollDrift() {
    const coupleEl = document.querySelector(".couple-names");
    if (!coupleEl) return;

    window.addEventListener("scroll", () => {
        const drift = Math.min(window.scrollY * 0.14, 45);
        coupleEl.style.marginTop = `${drift}px`;
    }, { passive: true });
})();
// Gold glitter sparkles over the couple names
(function coupleGlitter() {
    const coupleEl = document.querySelector(".couple-names");
    if (!coupleEl) return;

    const spawnSparkle = () => {
        if (!document.body.classList.contains("gate-open")) return;

        const sparkle = document.createElement("span");
        sparkle.className = "glitter-sparkle";
        sparkle.textContent = Math.random() > 0.5 ? "✦" : "✧";

        const rect = coupleEl.getBoundingClientRect();
        const x = Math.random() * rect.width;
        const y = Math.random() * rect.height;
        const size = 9 + Math.random() * 10;

        sparkle.style.left = `${x}px`;
        sparkle.style.top = `${y}px`;
        sparkle.style.fontSize = `${size}px`;

        coupleEl.appendChild(sparkle);

        setTimeout(() => {
            sparkle.remove();
        }, 1200);
    };

    setInterval(spawnSparkle, 280);
})();