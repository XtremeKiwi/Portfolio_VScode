import { renderSkill, skillGroups } from "../data/skillData.js";

const portfolioSkills = {
    web: [
        "HTML/CSS", "JavaScript/TypeScript", "Vue.JS", "Node.JS", "Express.JS",
        "Sequelize.JS", "Git", "SQL", "HTTP", "GDScript", "Azure", "WordPress", "Figma"
    ],
    threeD: [
        "Blender", "Substance Painter", "ZBrush", "Marvelous Designer",
        "Premiere Pro", "After Effects", "DaVinci Resolve"
    ],
    products: ["Blender", "ZBrush", "Chitubox"],
    games: ["Godot", "Unity", "Blender", "GDScript", "C#"],
    other: [
        "Photoshop", "Illustrator", "InDesign", "Vector", "Pixel", "Layout", "Mixcraft 9 (D.A.W)"
    ]
};

const skillsByName = new Map(skillGroups.flatMap((group) => group.skills).map((skill) => [skill.name, skill]));

const renderPortfolioSkills = (skillNames) => `
    <div class="portfolio-section-skills" role="group" aria-label="Kompetencer">
        <h3>Kompetencer</h3>
        <div class="portfolio-section-skills-list">
            ${skillNames.map((skillName) => renderSkill(skillsByName.get(skillName))).join("")}
        </div>
    </div>
`;

class PortfolioPieceContainer extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <div class="portfolio-piece-container">
                <section class="portfolio-wrapper portfolio-wrapper-primary" aria-labelledby="webdev-title">
                    <h2 id="webdev-title">Webudvikling / Design</h2>
                    <div class="portfolio-grid1"></div>
                    <div class="portfolio-section-description portfolio-section-description-primary">
                        ${renderPortfolioSkills(portfolioSkills.web)}
                        <p>
                            Et udvalg af websites, brugerflader og interaktive projekter fra studie- og selvstændigt arbejde.
                        </p>
                    </div>
                </section>

                <section class="portfolio-wrapper portfolio-wrapper-secondary portfolio-wrapper-secondary--reverse"
                    aria-labelledby="games-title">
                    <div class="portfolio-secondary-content">
                        <div class="portfolio-secondary-gallery">
                            <h2 id="games-title">Spiludvikling</h2>
                            <p class="portfolio-game-note">Kan spilles i browseren</p>
                            <div class="portfolio-grid5" tabindex="0" role="region"
                                aria-label="Eksempler på spiludvikling"></div>
                            <p class="portfolio-scroll-hint">Rul ned i galleriet for at se flere projekter <span aria-hidden="true">↓</span></p>
                        </div>
                        <div class="portfolio-section-description">
                            ${renderPortfolioSkills(portfolioSkills.games)}
                            <p>
                                Et udvalg af spilprojekter og de værktøjer, jeg bruger til at udvikle dem.
                            </p>
                        </div>
                    </div>
                </section>

                <section class="portfolio-wrapper portfolio-wrapper-secondary" aria-labelledby="threedee-title">
                    <div class="portfolio-secondary-content">
                        <div class="portfolio-secondary-gallery">
                            <h2 id="threedee-title">3D Design</h2>
                            <div class="portfolio-grid2" tabindex="0" role="region"
                                aria-label="Eksempler på 3D-design"></div>
                            <p class="portfolio-scroll-hint">Rul ned i galleriet for at se flere projekter <span aria-hidden="true">↓</span></p>
                        </div>
                        <div class="portfolio-section-description">
                            ${renderPortfolioSkills(portfolioSkills.threeD)}
                            <p>
                                En blanding af forskellige 3D-projekter, jeg har lavet i løbet af de sidste tre år. For det meste har jeg fokuseret på character design, men er også begyndt at lave motion design.
                            </p>
                        </div>
                    </div>
                </section>

                <section class="portfolio-wrapper portfolio-wrapper-secondary portfolio-wrapper-secondary--reverse"
                    aria-labelledby="products-title">
                    <div class="portfolio-secondary-content">
                        <div class="portfolio-secondary-gallery">
                            <h2 id="products-title">Fysiske produkter &amp; STLs</h2>
                            <div class="portfolio-grid3" tabindex="0" role="region"
                                aria-label="Eksempler på fysiske produkter og STL-filer"></div>
                            <p class="portfolio-scroll-hint">Rul ned i galleriet for at se flere projekter <span aria-hidden="true">↓</span></p>
                        </div>
                        <div class="portfolio-section-description">
                            ${renderPortfolioSkills(portfolioSkills.products)}
                            <p>
                                Her samler jeg modeller, der er tænkt som fysiske produkter eller digitale STL-filer.
                                Arbejdet forbinder digital formgivning med idéen om at kunne printe, bruge eller dele designet.
                            </p>
                        </div>
                    </div>
                </section>

                <section class="portfolio-wrapper portfolio-wrapper-secondary portfolio-wrapper-secondary--other"
                    aria-labelledby="other-title">
                    <div class="portfolio-secondary-content">
                        <div class="portfolio-secondary-gallery">
                            <h2 id="other-title">Andet</h2>
                            <div class="portfolio-grid4" tabindex="0" role="region"
                                aria-label="Eksempler på andet"></div>
                            <p class="portfolio-other-examples">Flere eksempler kommer snart</p>
                            <p class="portfolio-scroll-hint">Rul ned i galleriet for at se flere projekter <span aria-hidden="true">↓</span></p>
                        </div>
                        <div class="portfolio-section-description">
                            ${renderPortfolioSkills(portfolioSkills.other)}
                            <p>
                                Her finder du et udvalg af projekter, idéer og kreative eksperimenter på tværs af forskellige medier, flere eksempler kommer snart.
                            </p>
                        </div>
                    </div>
                </section>
            </div>
        `;
    }
}

customElements.define("portfolio-piece-container", PortfolioPieceContainer);
