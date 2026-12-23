class AboutMe extends HTMLElement {
    connectedCallback() {
        const backgroundVideo = window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? ""
            : `
                <video class="about-me-background-video" autoplay muted loop playsinline aria-hidden="true" tabindex="-1">
                    <source src="img/tealBackground.webm" type="video/webm">
                </video>
            `;
        this.innerHTML = `
            <section class="about-me-container">
                <div class="about-me-wrapper">
                    <div class="about-me-intro">
                        <h2>Hejsa og velkommen til mit portefølje! Mit navn er Kiwi Mai, jeg er multimediedesigner og læser
                            top-up i webudvikling hos Zealand Roskilde.</h2>
                    </div>
                </div>

                <div class="about-me-image-container image">
                    <img class="about-me-image" src="img/Portrait 2.png" alt="Billede af mig, Kiwi Mai">
                </div>

                <section class="wisdom-generator-container">
                    <button id="wisdom-button" onclick="wisdomGenerator()">Ny visdom</button>
                    <span id="wisdom-span"></span>
                </section>
            </section>
        `;

        if (backgroundVideo) {
            const hero = this.closest(".portfolio-hero");
            if (!hero) {
                throw new Error("The about-me component must be inside .portfolio-hero.");
            }

            if (!hero.querySelector(".about-me-background-video")) {
                hero.insertAdjacentHTML("afterbegin", backgroundVideo);
            }
        }
    }
}

customElements.define("about-me", AboutMe);
