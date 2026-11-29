const revealTargets = [
    ".header .title-and-contact",
    ".header .portfolio-downloads",
    ".portfolio-container > about-me",
    ".portfolio-wrapper",
    ".cv-container",
    ".fact-wrapper",
    ".recommendation-wrapper",
    ".courses-wrapper",
    ".other-experience-wrapper",
    "social-links",
    "portfolio-footer"
];

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reducedMotion && "IntersectionObserver" in window) {
    customElements.whenDefined("portfolio-footer").then(() => {
        const elements = document.querySelectorAll(revealTargets.join(", "));
        const observer = new IntersectionObserver((entries, currentObserver) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    currentObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: "0px 0px -32px 0px"
        });

        elements.forEach((element) => {
            element.classList.add("scroll-reveal");
            observer.observe(element);
        });
    });
}
