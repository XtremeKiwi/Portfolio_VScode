class CvSection extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <div class="cv-and-fact-background">
                <div class="cv-and-fact-container">
                    <div class="cv-container">
                        <div class="cv-wrapper">
                            <h2>Arbejdserfaring</h2>
                            <div class="cv-content work-experience"></div>
                        </div>
                    </div>

                    <div class="fact-container">
                        <div class="fact-wrapper">
                            <h2>Nogle fakta om mig</h2>
                            <div class="fact-list">
                                <ul class="fact-list-items">
                                    <li>Som person er jeg meget nysgerrig og elsker at lære noget nyt, især inden for programmering og kunstverdenen.</li>
                                    <li>Jeg synes, det ville være sjovt at lave nogle simple spil i Unity og Godot, men endte med at blive helt opslugt af det.</li>
                                    <li>Min mest dyrebare ejendel er min custom Gibson Flying V-guitar, og jeg har også tilføjet et Roland Seaboard til min instrumentsamling.</li>
                                    <li>Jeg synes, den bedste film til dato er den originale 'Alien'; det kan ikke diskuteres.</li>
                                    <li>Jeg eksperimenterer med at køre LLM-modeller lokalt, da AI er et utroligt brugbart værktøj, men jeg er forsigtig med at bruge teknologigiganterne.</li>
                                    <li>Jeg ejer tre 3D-printere; efterhånden består jeg nok af 50 % mikroplast.</li>
                                    <li>Heavy metal og hård elektronisk musik er mine yndlingsgenrer, men jeg elsker alle former for musik, især når den bliver eksperimenterende.</li>
                                    <li>Som minimum skal jeg drikke to kopper kaffe om morgenen, ellers bliver det en lang dag.</li>
                                </ul>
                            </div>
                        </div>

                        <div class="recommendation-wrapper">
                            <h2>Anbefalinger</h2>
                            <div class="recommendation">
                                <div class="recommendation-text">
                                    <h3>Zealand Connected Starters</h3>
                                    <p>Svetlana Drevskich</p>
                                </div>
                                <a href="PDFs/anbefaling Kiwi.pdf" download><button>Download PDF</button></a>
                            </div>

                             <div class="recommendation">
                                <div class="recommendation-text">
                                    <h3>Makerspace Køge</h3>
                                    <p>Henrik (Hemi) Mikkelsen</p>
                                </div>
                                <a href="PDFs/anbefaling Kiwi Hemi.pdf" download><button>Download PDF</button></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
}

customElements.define("cv-section", CvSection);
