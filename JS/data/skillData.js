// Adjust each skill's level from 1 to 5 to update its dots.
export const skillGroups = [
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
            { name: "GDScript", level: 3 },
            { name: "Godot", level: 3 },
            { name: "Unity", level: 2 },
            { name: "C#", level: 2 },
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
            { name: "DaVinci Resolve", level: 2 }
        ]
    }
];

export const renderSkill = ({ name, level }) => {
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
