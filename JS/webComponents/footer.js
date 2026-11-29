class PortfolioFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <footer class="footer">
                <div class="footer-text">
                    <h2>Kontakt mig</h2>
                    <p class="footer-brand">{ KIWI-MAI }</p>
                    <section aria-label="Contact details">
                        <h2><a href="mailto:KiwiMai@protonmail.com">KiwiMai@protonmail.com</a></h2>
                        <h2><a href="tel:+4522978484">+45 22 97 84 84</a></h2>
                    </section>
                </div>
            </footer>
        `;
    }
}

customElements.define("portfolio-footer", PortfolioFooter);
