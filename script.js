document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contact-form");
    const status = document.getElementById("form-status");
    const submitBtn = document.getElementById("submit-btn");

    if (form) {
        form.addEventListener("submit", async function (event) {
            event.preventDefault(); // Pinipigilan ang pag-refresh ng page

            const formspreeEndpoint = "https://formspree.io/f/xpqgdzvq";

            // Pagpapakita ng loading state
            submitBtn.disabled = true;
            submitBtn.innerText = "Sending...";
            status.className = "form-status processing";
            status.innerText = "Sending your message, please wait...";

            const formData = new FormData(form);

            try {
                const response = await fetch(formspreeEndpoint, {
                    method: "POST",
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    status.className = "form-status success";
                    status.innerText = "Thanks! Your message has been sent successfully. I'll get back to you soon.";
                    form.reset(); // Nililinis ang form inputs
                } else {
                    const data = await response.json();
                    if (Object.hasOwn(data, 'errors')) {
                        status.innerText = data.errors.map(error => error.message).join(", ");
                    } else {
                        status.innerText = "Oops! There was a problem submitting your form.";
                    }
                    status.className = "form-status error";
                }
            } catch (error) {
                status.className = "form-status error";
                status.innerText = "Oops! Network error. Please check your internet connection.";
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerText = "Send Message";
            }
        });
    }

    // ----- SCROLL REVEAL -----
    const revealEls = document.querySelectorAll(".reveal");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
        revealEls.forEach(el => el.classList.add("is-visible"));
    } else if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

        revealEls.forEach(el => revealObserver.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add("is-visible"));
    }

    // ----- HEADER STATE ON SCROLL -----
    const header = document.querySelector(".main-header");
    const backToTop = document.getElementById("back-to-top");

    function handleScrollChrome() {
        const scrolled = window.scrollY > 40;
        if (header) header.classList.toggle("is-scrolled", scrolled);
        if (backToTop) backToTop.classList.toggle("is-visible", window.scrollY > 500);
    }
    handleScrollChrome();
    window.addEventListener("scroll", handleScrollChrome, { passive: true });

    if (backToTop) {
        backToTop.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // ----- ACTIVE NAV LINK WHILE SCROLLING (SCROLLSPY) -----
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = Array.from(navLinks)
        .map(link => document.querySelector(link.getAttribute("href")))
        .filter(Boolean);

    if (sections.length && "IntersectionObserver" in window) {
        const spyObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = "#" + entry.target.id;
                    navLinks.forEach(link => {
                        link.classList.toggle("active", link.getAttribute("href") === id);
                    });
                }
            });
        }, { rootMargin: "-45% 0px -45% 0px" });

        sections.forEach(section => spyObserver.observe(section));
    }

    // ----- ANIMATED STAT COUNTER -----
    const counters = document.querySelectorAll("[data-count]");
    if (counters.length && "IntersectionObserver" in window) {
        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                const target = parseInt(el.getAttribute("data-count"), 10) || 0;
                const suffix = el.getAttribute("data-suffix") || "";
                const duration = 900;
                const start = performance.now();

                function step(now) {
                    const progress = Math.min((now - start) / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    el.textContent = Math.round(eased * target) + suffix;
                    if (progress < 1) requestAnimationFrame(step);
                }
                requestAnimationFrame(step);
                observer.unobserve(el);
            });
        }, { threshold: 0.6 });

        counters.forEach(el => counterObserver.observe(el));
    }
});