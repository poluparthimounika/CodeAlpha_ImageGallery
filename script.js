// ===============================
// AURAGALLERY - JAVASCRIPT
// ===============================


// Gallery Data

const images = [

    {
        id: 1,
        title: "Mountain Escape",
        category: "nature",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80"
    },

    {
        id: 2,
        title: "Ocean Horizon",
        category: "nature",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80"
    },

    {
        id: 3,
        title: "Urban Lights",
        category: "architecture",
        image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=900&q=80"
    },

    {
        id: 4,
        title: "Forest Path",
        category: "nature",
        image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=80"
    },

    {
        id: 5,
        title: "City Journey",
        category: "travel",
        image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=900&q=80"
    },

    {
        id: 6,
        title: "Desert Adventure",
        category: "travel",
        image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=900&q=80"
    },

    {
        id: 7,
        title: "Wild Companion",
        category: "animals",
        image: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=900&q=80"
    },

    {
        id: 8,
        title: "Modern Structure",
        category: "architecture",
        image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=900&q=80"
    },

    {
        id: 9,
        title: "Tropical Escape",
        category: "travel",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80"
    },

    {
        id: 10,
        title: "Wild Beauty",
        category: "animals",
        image: "https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=900&q=80"
    }

];


// DOM Elements

const gallery = document.getElementById("gallery");

const searchInput =
    document.getElementById("searchInput");

const filterButtons =
    document.querySelectorAll(".filter-btn");

const lightbox =
    document.getElementById("lightbox");

const lightboxImage =
    document.getElementById("lightboxImage");

const lightboxTitle =
    document.getElementById("lightboxTitle");

const lightboxCategory =
    document.getElementById("lightboxCategory");

const currentImage =
    document.getElementById("currentImage");

const totalImages =
    document.getElementById("totalImages");

const emptyState =
    document.getElementById("emptyState");


// State

let currentCategory = "all";

let filteredImages = [...images];

let currentIndex = 0;

let favorites =
    JSON.parse(localStorage.getItem("auraFavorites")) || [];


// ===============================
// RENDER GALLERY
// ===============================

function renderGallery() {

    gallery.innerHTML = "";

    if (filteredImages.length === 0) {

        emptyState.classList.remove("hidden");

        return;

    }

    emptyState.classList.add("hidden");


    filteredImages.forEach((item, index) => {

        const card =
            document.createElement("article");

        card.className = "gallery-card";


        const isFavorite =
            favorites.includes(item.id);


        card.innerHTML = `

            <img
                src="${item.image}"
                alt="${item.title}"
                loading="lazy"
            >

            <button
                class="favorite-btn ${isFavorite ? "active" : ""}"
                data-id="${item.id}"
                aria-label="Add to favorites"
            >
                ${isFavorite ? "♥" : "♡"}
            </button>

            <div class="card-overlay">

                <p>${item.category}</p>

                <h3>${item.title}</h3>

            </div>

        `;


        // Open lightbox

        card.addEventListener("click", (event) => {

            if (
                event.target.classList.contains(
                    "favorite-btn"
                )
            ) {
                return;
            }

            openLightbox(index);

        });


        // Favorite

        const favoriteButton =
            card.querySelector(".favorite-btn");


        favoriteButton.addEventListener(
            "click",
            (event) => {

                event.stopPropagation();

                toggleFavorite(item.id);

            }
        );


        gallery.appendChild(card);

    });

}


// ===============================
// FILTER
// ===============================

function filterGallery() {

    const searchTerm =
        searchInput.value
            .toLowerCase()
            .trim();


    filteredImages = images.filter(item => {

        const matchesCategory =
            currentCategory === "all" ||
            item.category === currentCategory;


        const matchesSearch =
            item.title
                .toLowerCase()
                .includes(searchTerm);


        return matchesCategory &&
               matchesSearch;

    });


    renderGallery();

}


// Filter buttons

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        currentCategory =
            button.dataset.category;

        filterGallery();

    });

});


// Search

searchInput.addEventListener(
    "input",
    filterGallery
);


// ===============================
// LIGHTBOX
// ===============================

function openLightbox(index) {

    currentIndex = index;

    updateLightbox();

    lightbox.classList.remove("hidden");

    document.body.style.overflow = "hidden";

}


function updateLightbox() {

    const item =
        filteredImages[currentIndex];


    lightboxImage.src =
        item.image;

    lightboxImage.alt =
        item.title;

    lightboxTitle.textContent =
        item.title;

    lightboxCategory.textContent =
        item.category;


    currentImage.textContent =
        currentIndex + 1;

    totalImages.textContent =
        filteredImages.length;

}


// Previous

document
    .getElementById("previousBtn")
    .addEventListener("click", () => {

        currentIndex--;

        if (currentIndex < 0) {
            currentIndex =
                filteredImages.length - 1;
        }

        updateLightbox();

    });


// Next

document
    .getElementById("nextBtn")
    .addEventListener("click", () => {

        currentIndex++;

        if (
            currentIndex >=
            filteredImages.length
        ) {
            currentIndex = 0;
        }

        updateLightbox();

    });


// Close

document
    .getElementById("closeLightbox")
    .addEventListener("click", closeLightbox);


function closeLightbox() {

    lightbox.classList.add("hidden");

    document.body.style.overflow = "auto";

}


// Click outside image

lightbox.addEventListener(
    "click",
    (event) => {

        if (event.target === lightbox) {
            closeLightbox();
        }

    }
);


// ===============================
// KEYBOARD NAVIGATION
// ===============================

document.addEventListener(
    "keydown",
    (event) => {

        if (lightbox.classList.contains("hidden")) {
            return;
        }


        if (event.key === "Escape") {
            closeLightbox();
        }


        if (event.key === "ArrowRight") {

            document
                .getElementById("nextBtn")
                .click();

        }


        if (event.key === "ArrowLeft") {

            document
                .getElementById("previousBtn")
                .click();

        }

    }
);


// ===============================
// FAVORITES
// ===============================

function toggleFavorite(id) {

    if (favorites.includes(id)) {

        favorites =
            favorites.filter(
                favoriteId =>
                    favoriteId !== id
            );

    } else {

        favorites.push(id);

    }


    localStorage.setItem(
        "auraFavorites",
        JSON.stringify(favorites)
    );


    updateFavoriteCount();

    renderGallery();

}


// Favorite count

function updateFavoriteCount() {

    document.getElementById(
        "favoriteCount"
    ).textContent =
        favorites.length;

}


// Favorites button

document
    .getElementById("favoritesBtn")
    .addEventListener("click", () => {

        if (favorites.length === 0) {

            alert("You haven't added any favorites yet.");

            return;

        }


        filteredImages =
            images.filter(item =>
                favorites.includes(item.id)
            );


        renderGallery();

    });


// ===============================
// THEME
// ===============================

const themeBtn =
    document.getElementById("themeBtn");


themeBtn.addEventListener(
    "click",
    () => {

        document.body.classList.toggle("dark");

        const darkMode =
            document.body.classList.contains("dark");


        themeBtn.textContent =
            darkMode ? "🌙" : "☀️";


        localStorage.setItem(
            "auraTheme",
            darkMode ? "dark" : "light"
        );

    }
);


// Restore theme

const savedTheme =
    localStorage.getItem("auraTheme");


if (savedTheme === "dark") {

    document.body.classList.add("dark");

    themeBtn.textContent = "🌙";

}


// ===============================
// INITIALIZE
// ===============================

renderGallery();

updateFavoriteCount();