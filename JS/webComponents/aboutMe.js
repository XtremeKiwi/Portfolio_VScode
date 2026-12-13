// Adjust each skill's level from 1 to 5 to update its dots.
const skillGroups = [
    {
        name: "Adobe / Affinity",
        skills: [
            { name: "Photoshop", level: 4 },
            { name: "Illustrator", level: 4 },
            { name: "Premiere Pro", level: 4 },
            { name: "After Effects", level: 3 },
            { name: "InDesign", level: 4 },
            { name: "Vector", level: 3 },
            { name: "Pixel", level: 3 },
            { name: "Layout", level: 4 }
        ]
    },
    {
        name: "3D",
        skills: [
            { name: "Blender", level: 5 },
            { name: "Substance Painter", level: 3 },
            { name: "ZBrush", level: 5 },
            { name: "Marvelous Designer", level: 2 }
        ]
    },
    {
        name: "Programmering",
        skills: [
            { name: "HTML/CSS", level: 4 },
            { name: "JavaScript/TypeScript", level: 3 },
            { name: "Vue.JS", level: 3 },
            { name: "Node.JS", level: 3 },
            { name: "Express.JS", level: 3 },
            { name: "Sequelize.JS", level: 3 },
            { name: "Git", level: 4 },
            { name: "SQL", level: 3 },
            { name: "HTTP", level: 4 },
            { name: "GDScript", level: 2 },
            { name: "Azure", level: 2 }
        ]
    },
    {
        name: "Andet",
        skills: [
            { name: "Mixcraft 9 (D.A.W)", level: 4 },
            { name: "Chitubox", level: 5 },
            { name: "WordPress", level: 4 },
            { name: "Figma", level: 4 },
            { name: "Davinci Resolve", level: 2 }
        ]
    }
];

const renderSkill = ({ name, level }) => {
    if (!Number.isInteger(level) || level < 1 || level > 5) {
        throw new RangeError(`Skill level for "${name}" must be between 1 and 5.`);
    }

    const intensity = (0.2 + ((level - 1) / 4) * 0.8).toFixed(2);
    const dots = Array.from({ length: 5 }, (_, index) =>
        `<span class="skill-dot${index < level ? " is-active" : ""}" aria-hidden="true"></span>`
    ).join("");

    return `
        <div class="skill-chip">
            <span class="skill-name">${name}</span>
            <span class="skill-rating" role="img" aria-label="Færdighedsniveau: ${level} ud af 5"
                style="--skill-opacity: ${intensity}">
                ${dots}
            </span>
        </div>
    `;
};

class AboutMe extends HTMLElement {
    connectedCallback() {
        const backgroundVideo = window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? ""
            : `
                <video class="about-me-background-video" autoplay muted loop playsinline aria-hidden="true" tabindex="-1">
                    <source src="img/tealBackground.webm" type="video/webm">
                </video>
            `;
        const skillGroupsHTML = skillGroups.map((group, index) => `
            <section class="about-me-skill-example" aria-labelledby="skill-group-${index}">
                <h3 id="skill-group-${index}">${group.name}</h3>
                <div class="about-me-skill-list">
                    ${group.skills.map(renderSkill).join("")}
                </div>
            </section>
        `).join("");

        this.innerHTML = `
            <section class="about-me-container">
                ${backgroundVideo}
                <div class="about-me-wrapper">
                    <div class="about-me-intro">
                        <h2>Hejsa og velkommen til mit portefølje! Mit navn er Kiwi Mai, jeg er multimediedesigner og læser
                            top-up i webudvikling hos Zealand Roskilde.</h2>
                    </div>
                </div>

                <div class="about-me-image-container image">
                    <img class="about-me-image" src="img/Portrait 2.png" alt="Billede af mig, Kiwi Mai">
                </div>

                <div class="about-me-skills">
                    <div class="about-me-skill-groups">
                        ${skillGroupsHTML}
                    </div>
                </div>

                <section class="wisdom-generator-container">
                    <button id="wisdom-button" onclick="wisdomGenerator()">Ny visdom</button>
                    <span id="wisdom-span"></span>
                </section>
            </section>
        `;
    }
}

customElements.define("about-me", AboutMe);
