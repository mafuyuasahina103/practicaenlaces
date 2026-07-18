// ==========================================================
// GeekHub SPA - script.js
// ==========================================================

// -----------------------------
// 1. DATOS
// -----------------------------
const items = [
    {
        id: 1,
        title: "The Legend of Zelda: Breath of the Wild",
        category: "Videojuegos",
        company: "Nintendo",
        year: 2017,
        rating: 5,
        image: "https://placehold.co/350x450?text=Zelda+BOTW",
        description: "Un mundo abierto masivo lleno de exploración, puzzles y aventura en el reino de Hyrule.",
        official: "https://www.zelda.com/breath-of-the-wild/",
        wiki: "https://es.wikipedia.org/wiki/The_Legend_of_Zelda:_Breath_of_the_Wild",
        trailer: "https://www.youtube.com/results?search_query=Breath+of+the+Wild+trailer"
    },
    {
        id: 2,
        title: "Elden Ring",
        category: "Videojuegos",
        company: "FromSoftware",
        year: 2022,
        rating: 5,
        image: "https://placehold.co/350x450?text=Elden+Ring",
        description: "Un RPG de acción en un mundo abierto oscuro y desafiante creado junto a George R.R. Martin.",
        official: "https://en.eldenring.com/",
        wiki: "https://es.wikipedia.org/wiki/Elden_Ring",
        trailer: "https://www.youtube.com/results?search_query=Elden+Ring+trailer"
    },
    {
        id: 3,
        title: "Stardew Valley",
        category: "Videojuegos",
        company: "ConcernedApe",
        year: 2016,
        rating: 4,
        image: "https://placehold.co/350x450?text=Stardew+Valley",
        description: "Un simulador de granja relajante con exploración, minería y vida social en un pueblo.",
        official: "https://www.stardewvalley.net/",
        wiki: "https://es.wikipedia.org/wiki/Stardew_Valley",
        trailer: "https://www.youtube.com/results?search_query=Stardew+Valley+trailer"
    },
    {
        id: 4,
        title: "Attack on Titan",
        category: "Anime",
        company: "MAPPA / Wit Studio",
        year: 2013,
        rating: 5,
        image: "https://placehold.co/350x450?text=Attack+on+Titan",
        description: "La humanidad lucha por sobrevivir contra titanes gigantes detrás de enormes murallas.",
        official: "https://shingeki.tv/",
        wiki: "https://es.wikipedia.org/wiki/Shingeki_no_Kyojin",
        trailer: "https://www.youtube.com/results?search_query=Attack+on+Titan+trailer"
    },
    {
        id: 5,
        title: "Demon Slayer",
        category: "Anime",
        company: "Ufotable",
        year: 2019,
        rating: 5,
        image: "https://placehold.co/350x450?text=Demon+Slayer",
        description: "Un joven se convierte en cazador de demonios para salvar a su hermana convertida en uno.",
        official: "https://kimetsu.com/anime/",
        wiki: "https://es.wikipedia.org/wiki/Kimetsu_no_Yaiba",
        trailer: "https://www.youtube.com/results?search_query=Demon+Slayer+trailer"
    },
    {
        id: 6,
        title: "One Piece",
        category: "Anime",
        company: "Toei Animation",
        year: 1999,
        rating: 5,
        image: "https://placehold.co/350x450?text=One+Piece",
        description: "Monkey D. Luffy y su tripulación buscan el mayor tesoro del mundo, el One Piece.",
        official: "https://one-piece.com/",
        wiki: "https://es.wikipedia.org/wiki/One_Piece",
        trailer: "https://www.youtube.com/results?search_query=One+Piece+trailer"
    },
    {
        id: 7,
        title: "Interstellar",
        category: "Películas",
        company: "Paramount / Warner Bros.",
        year: 2014,
        rating: 5,
        image: "https://placehold.co/350x450?text=Interstellar",
        description: "Un grupo de astronautas viaja a través de un agujero de gusano en busca de un nuevo hogar para la humanidad.",
        official: "https://www.interstellarmovie.net/",
        wiki: "https://es.wikipedia.org/wiki/Interstellar",
        trailer: "https://www.youtube.com/results?search_query=Interstellar+trailer"
    },
    {
        id: 8,
        title: "Spider-Man: Into the Spider-Verse",
        category: "Películas",
        company: "Sony Pictures Animation",
        year: 2018,
        rating: 5,
        image: "https://placehold.co/350x450?text=Spider-Verse",
        description: "Miles Morales se convierte en Spider-Man y se une a héroes de otras dimensiones.",
        official: "https://www.spiderverse.movie/",
        wiki: "https://es.wikipedia.org/wiki/Spider-Man:_Into_the_Spider-Verse",
        trailer: "https://www.youtube.com/results?search_query=Into+the+Spider-Verse+trailer"
    },
    {
        id: 9,
        title: "Blade Runner 2049",
        category: "Películas",
        company: "Warner Bros.",
        year: 2017,
        rating: 4,
        image: "https://placehold.co/350x450?text=Blade+Runner+2049",
        description: "Un joven blade runner descubre un secreto que podría sumir a la sociedad en el caos.",
        official: "https://www.bladerunnermovie.com/",
        wiki: "https://es.wikipedia.org/wiki/Blade_Runner_2049",
        trailer: "https://www.youtube.com/results?search_query=Blade+Runner+2049+trailer"
    },
    {
        id: 10,
        title: "Stranger Things",
        category: "Series",
        company: "Netflix",
        year: 2016,
        rating: 5,
        image: "https://placehold.co/350x450?text=Stranger+Things",
        description: "Un grupo de niños se enfrenta a fuerzas sobrenaturales y experimentos secretos del gobierno.",
        official: "https://www.netflix.com/title/80057281",
        wiki: "https://es.wikipedia.org/wiki/Stranger_Things",
        trailer: "https://www.youtube.com/results?search_query=Stranger+Things+trailer"
    },
    {
        id: 11,
        title: "Breaking Bad",
        category: "Series",
        company: "AMC",
        year: 2008,
        rating: 5,
        image: "https://placehold.co/350x450?text=Breaking+Bad",
        description: "Un profesor de química se convierte en fabricante de metanfetaminas tras un diagnóstico terminal.",
        official: "https://www.amc.com/shows/breaking-bad",
        wiki: "https://es.wikipedia.org/wiki/Breaking_Bad",
        trailer: "https://www.youtube.com/results?search_query=Breaking+Bad+trailer"
    },
    {
        id: 12,
        title: "The Mandalorian",
        category: "Series",
        company: "Lucasfilm / Disney+",
        year: 2019,
        rating: 4,
        image: "https://placehold.co/350x450?text=The+Mandalorian",
        description: "Un cazarrecompensas solitario viaja por los confines de la galaxia protegiendo a un misterioso niño.",
        official: "https://www.starwars.com/the-mandalorian",
        wiki: "https://es.wikipedia.org/wiki/The_Mandalorian",
        trailer: "https://www.youtube.com/results?search_query=The+Mandalorian+trailer"
    },
    {
        id: 13,
        title: "El nombre del viento",
        category: "Libros",
        company: "Patrick Rothfuss",
        year: 2007,
        rating: 5,
        image: "https://placehold.co/350x450?text=Nombre+del+Viento",
        description: "La historia de Kvothe, un legendario mago, músico y aventurero, contada por él mismo.",
        official: "https://patrickrothfuss.com/",
        wiki: "https://es.wikipedia.org/wiki/El_nombre_del_viento",
        trailer: "https://www.youtube.com/results?search_query=El+nombre+del+viento+booktrailer"
    },
    {
        id: 14,
        title: "Mistborn: El imperio final",
        category: "Libros",
        company: "Brandon Sanderson",
        year: 2006,
        rating: 5,
        image: "https://placehold.co/350x450?text=Mistborn",
        description: "En un mundo dominado por la ceniza, una joven descubre poderes para derrocar a un tirano inmortal.",
        official: "https://www.brandonsanderson.com/books/mistborn/mistborn-the-final-empire/",
        wiki: "https://es.wikipedia.org/wiki/Mistborn",
        trailer: "https://www.youtube.com/results?search_query=Mistborn+booktrailer"
    },
    {
        id: 15,
        title: "Dune",
        category: "Libros",
        company: "Frank Herbert",
        year: 1965,
        rating: 5,
        image: "https://placehold.co/350x450?text=Dune",
        description: "En el desértico planeta Arrakis, Paul Atreides se ve envuelto en una lucha por el poder y el destino.",
        official: "https://www.doi.org/dune",
        wiki: "https://es.wikipedia.org/wiki/Dune_(novela)",
        trailer: "https://www.youtube.com/results?search_query=Dune+booktrailer"
    }
];

// -----------------------------
// 2. ESTADO DE LA APLICACIÓN
// -----------------------------
const state = {
    category: "Todos",
    search: "",
    sort: null // 'az' | 'rating' | null
};

// -----------------------------
// 3. REFERENCIAS AL DOM
// -----------------------------
const cardsContainer = document.getElementById("cardsContainer");
const totalItemsEl = document.getElementById("totalItems");
const detailsContainer = document.getElementById("detailsContainer");
const searchInput = document.getElementById("search");
const searchButton = document.getElementById("searchButton");
const sortAZBtn = document.getElementById("sortAZ");
const sortRatingBtn = document.getElementById("sortRating");
const navLinks = document.querySelectorAll("nav a[data-category]");
const categoryButtons = document.querySelectorAll(".categoryButton[data-category]");

// -----------------------------
// 4. LÓGICA DE FILTRADO / ORDEN
// -----------------------------
function getFilteredItems() {
    let result = [...items];

    // Filtrar por categoría
    if (state.category !== "Todos") {
        result = result.filter((item) => item.category === state.category);
    }

    // Filtrar por búsqueda
    if (state.search.trim() !== "") {
        const term = state.search.trim().toLowerCase();
        result = result.filter(
            (item) =>
                item.title.toLowerCase().includes(term) ||
                item.company.toLowerCase().includes(term) ||
                item.category.toLowerCase().includes(term)
        );
    }

    // Ordenar
    if (state.sort === "az") {
        result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (state.sort === "rating") {
        result.sort((a, b) => b.rating - a.rating);
    }

    return result;
}

// -----------------------------
// 5. RENDERIZADO
// -----------------------------
function renderCards() {
    const filtered = getFilteredItems();

    cardsContainer.innerHTML = "";

    if (filtered.length === 0) {
        cardsContainer.innerHTML = `<p class="center">No se encontraron resultados.</p>`;
    } else {
        filtered.forEach((item) => {
            const card = document.createElement("div");
            card.classList.add("card");
            card.innerHTML = `
                <img src="${item.image}" alt="${item.title}">
                <div class="card-body">
                    <span class="category">${item.category}</span>
                    <h3>${item.title}</h3>
                    <p class="company">${item.company} · ${item.year}</p>
                    <p class="rating">${"⭐".repeat(item.rating)}</p>
                    <button data-id="${item.id}">Ver detalles</button>
                </div>
            `;
            cardsContainer.appendChild(card);
        });
    }

    totalItemsEl.textContent = filtered.length;
}

function renderDetails(item) {
    detailsContainer.innerHTML = `
        <img src="${item.image}" alt="${item.title}">
        <h2>${item.title}</h2>
        <p>${item.description}</p>
        <hr>
        <h3>Información</h3>
        <ul>
            <li><strong>Categoría:</strong> ${item.category}</li>
            <li><strong>Año:</strong> ${item.year}</li>
            <li><strong>Empresa:</strong> ${item.company}</li>
            <li><strong>Calificación:</strong> ${"⭐".repeat(item.rating)}</li>
        </ul>
        <hr>
        <h3>Enlaces</h3>
        <div class="links">
            <a href="${item.official}" target="_blank" rel="noopener">Sitio Oficial</a>
            <a href="${item.wiki}" target="_blank" rel="noopener">Wikipedia</a>
            <a href="${item.trailer}" target="_blank" rel="noopener">Trailer</a>
        </div>
    `;
}

// -----------------------------
// 6. MANEJO DE ACTIVOS (active / activeButton)
// -----------------------------
function setActiveCategory(category) {
    state.category = category;

    navLinks.forEach((link) => {
        link.classList.toggle("active", link.dataset.category === category);
    });

    categoryButtons.forEach((btn) => {
        btn.classList.toggle("activeButton", btn.dataset.category === category);
    });

    renderCards();
}

// -----------------------------
// 7. EVENTOS
// -----------------------------

// Navegación superior
navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        setActiveCategory(link.dataset.category);
    });
});

// Botones de categoría en el aside
categoryButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        setActiveCategory(btn.dataset.category);
    });
});

// Búsqueda
function doSearch() {
    state.search = searchInput.value;
    renderCards();
}

searchButton.addEventListener("click", doSearch);
searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        doSearch();
    }
});
searchInput.addEventListener("input", () => {
    // búsqueda en vivo
    state.search = searchInput.value;
    renderCards();
});

// Ordenar A → Z
sortAZBtn.addEventListener("click", () => {
    state.sort = state.sort === "az" ? null : "az";
    renderCards();
});

// Ordenar por calificación
sortRatingBtn.addEventListener("click", () => {
    state.sort = state.sort === "rating" ? null : "rating";
    renderCards();
});

// Delegación de eventos para las tarjetas (ver detalles)
cardsContainer.addEventListener("click", (e) => {
    const button = e.target.closest("button[data-id]");
    if (!button) return;

    const id = Number(button.dataset.id);
    const item = items.find((i) => i.id === id);
    if (item) {
        renderDetails(item);
        // Desplazar a los detalles en pantallas pequeñas
        document.querySelector(".details").scrollIntoView({ behavior: "smooth", block: "start" });
    }
});

// -----------------------------
// 8. INICIALIZACIÓN
// -----------------------------
renderCards();