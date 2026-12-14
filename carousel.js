
/* =================================
   AARCHE STUDIO - IMAGE CAROUSEL
================================= */

// PROJECT IMAGE DETAILS

const projects = [

    {
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600",
        category: "01 / RESIDENTIAL",
        title: "Modern Living Spaces",
        description: "Architecture designed for comfortable and elegant living."
    },

    {
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600",
        category: "02 / INTERIOR",
        title: "Beautiful Interiors",
        description: "Where simplicity meets elegance and functionality."
    },

    {
        image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1600",
        category: "03 / ARCHITECTURE",
        title: "Timeless Architecture",
        description: "Creating architectural spaces that inspire."
    },

    {
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1600",
        category: "04 / INTERIOR",
        title: "Elegant Home Design",
        description: "A perfect balance of beauty and functionality."
    },

    {
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1600",
        category: "05 / RESIDENTIAL",
        title: "Contemporary Homes",
        description: "Thoughtfully designed spaces for modern lifestyles."
    },

    {
        image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1600",
        category: "06 / ARCHITECTURE",
        title: "Premium Spaces",
        description: "Architecture with a timeless character."
    },

    {
        image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1600",
        category: "07 / INTERIOR",
        title: "Luxury Living",
        description: "Sophisticated interiors with carefully selected details."
    },

    {
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600",
        category: "08 / RESIDENTIAL",
        title: "Modern Villa",
        description: "A modern architectural expression of comfortable living."
    }

];


// GET HTML ELEMENTS

const carouselContainer =
    document.getElementById("carouselContainer");

const thumbnailContainer =
    document.getElementById("thumbnailContainer");


// VARIABLES

let current = 0;
let timer;


// CREATE MAIN CAROUSEL

carouselContainer.innerHTML = `

    <section class="carousel-section">

        ${projects.map((project, index) => `

            <div class="carousel-slide ${index === 0 ? "active" : ""}">

                <img
                    src="${project.image}"
                    alt="${project.title}"
                >

                <div class="slide-content">

                    <p class="slide-label">
                        ${project.category}
                    </p>

                    <h1>${project.title}</h1>

                    <p>${project.description}</p>

                </div>

            </div>

        `).join("")}


        <button class="arrow prev" aria-label="Previous image">
            &#10094;
        </button>

        <button class="arrow next" aria-label="Next image">
            &#10095;
        </button>

        <div class="slide-counter"></div>

    </section>

`;


// CREATE THUMBNAIL GALLERY

thumbnailContainer.innerHTML = projects.map((project, index) => `

    <button
        class="thumbnail ${index === 0 ? "active" : ""}"
        data-index="${index}"
        aria-label="View ${project.title}"
        aria-pressed="${index === 0}"
    >

        <img
            src="${project.image}"
            alt="${project.title}"
            loading="lazy"
        >

        <p>${project.title}</p>

    </button>

`).join("");


// SELECT ELEMENTS

const slides =
    document.querySelectorAll(".carousel-slide");

const thumbnails =
    document.querySelectorAll(".thumbnail");

const nextButton =
    document.querySelector(".next");

const prevButton =
    document.querySelector(".prev");

const counter =
    document.querySelector(".slide-counter");


// UPDATE IMAGE AND THUMBNAIL

function showSlide(index) {

    // Remove previous active slide

    slides[current].classList.remove("active");

    thumbnails[current].classList.remove("active");

    thumbnails[current].setAttribute("aria-pressed", "false");


    // Select new image

    current = (index + projects.length) % projects.length;


    // Activate selected image

    slides[current].classList.add("active");

    thumbnails[current].classList.add("active");

    thumbnails[current].setAttribute("aria-pressed", "true");


    // Update image counter

    counter.textContent =
        `${String(current + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`;

}


// NEXT IMAGE

nextButton.addEventListener("click", function () {

    showSlide(current + 1);

    startTimer();

});


// PREVIOUS IMAGE

prevButton.addEventListener("click", function () {

    showSlide(current - 1);

    startTimer();

});


// CLICK THUMBNAIL TO OPEN IMAGE

thumbnails.forEach((thumbnail, index) => {

    thumbnail.addEventListener("click", function () {

        showSlide(index);

        startTimer();

    });

});


// AUTOMATIC IMAGE CHANGING

function startTimer() {

    clearInterval(timer);

    timer = setInterval(function () {

        showSlide(current + 1);

    }, 4000);

}


// INITIALIZE CAROUSEL

showSlide(0);

startTimer();
