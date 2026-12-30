customElements.whenDefined("portfolio-piece-container").then(() => {
    let pieceHTML1 = '';

    portfolioPiece1.forEach((piece) => {
        pieceHTML1 +=
            `
            <a href="${piece.href}">
                <div class="portfolio-piece">
                    <img class="portfolio-image" src="${piece.img}" alt="${piece.alt}">
                    <p>${piece.name}</p>
                </div>
            </a>
            `;
    });

    let pieceHTML2 = '';

    portfolioPiece2.forEach((piece) => {
        pieceHTML2 +=
            `
            <a href="${piece.href}">
                <div class="portfolio-piece">
                    <img class="portfolio-image" src="${piece.img}" alt="${piece.alt}">
                    <p>${piece.name}</p>
                </div>
            </a>
            `;
    });

    let pieceHTML3 = '';

    portfolioPiece3.forEach((piece) => {
        pieceHTML3 +=
            `
            <a href="${piece.href}">
                <div class="portfolio-piece">
                    <img class="portfolio-image" src="${piece.img}" alt="${piece.alt}">
                    <p>${piece.name}</p>
                </div>
            </a>
            `;
    });

    let pieceHTML4 = '';

    portfolioPiece4.forEach((piece) => {
        pieceHTML4 +=
            `
            <a href="${piece.href}">
                <div class="portfolio-piece">
                    <img class="portfolio-image" src="${piece.img}" alt="${piece.alt}">
                    <p>${piece.name}</p>
                </div>
            </a>
            `;
    });

    let pieceHTML5 = '';

    portfolioPiece5.forEach((piece) => {
        pieceHTML5 +=
            `
            <a href="${piece.href}">
                <div class="portfolio-piece">
                    <img class="portfolio-image" src="${piece.img}" alt="${piece.alt}">
                    <p>${piece.name}</p>
                </div>
            </a>
            `;
    });

    document.querySelector(".portfolio-grid1").innerHTML = pieceHTML1;
    document.querySelector(".portfolio-grid2").innerHTML = pieceHTML2;
    document.querySelector(".portfolio-grid3").innerHTML = pieceHTML3;
    document.querySelector(".portfolio-grid4").innerHTML = pieceHTML4;
    document.querySelector(".portfolio-grid5").innerHTML = pieceHTML5;

    const updateGalleryScrollHints = () => {
        document.querySelectorAll(".portfolio-secondary-gallery").forEach((gallery) => {
            const grid = gallery.querySelector(".portfolio-grid2, .portfolio-grid3, .portfolio-grid4, .portfolio-grid5");
            const hint = gallery.querySelector(".portfolio-scroll-hint");
            const scrollbarGutter = Math.max(0, grid.getBoundingClientRect().width - grid.clientWidth);

            hint.style.setProperty("--gallery-scrollbar-gutter", `${scrollbarGutter}px`);
            gallery.classList.toggle("has-more", grid.scrollHeight > grid.clientHeight);
        });
    };

    updateGalleryScrollHints();
    window.addEventListener("resize", updateGalleryScrollHints, { passive: true });
});
