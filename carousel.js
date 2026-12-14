
/* ==================================
   PROJECT IMAGE DETAILS
================================== */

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


/* ==================================
   GET HTML ELEMENTS
================================== */

const carouselContainer =
    document.getElementById("carouselContainer");

const thumbnailContainer =
    document.getElementById("thumbnailContainer");


let currentIndex = 0;
let slideTimer;


/* ==================================
   CREATE MAIN IMAGE FRAME
================================== */

carouselContainer.innerHTML = `

    <div class="carousel-frame">

        <div id="slidesContainer"></div>

        <button class="carousel-arrow prev"
                id="prevBtn"
                aria-label="Previous image">
            &#10094;
        </button>

        <button class="carousel-arrow next"
                id="nextBtn"
                aria-label="Next image">
            &#10095;
        </button>

        <div class="slide-counter" id="slideCounter">
            01 / 08
        </div>

    </div>

`;


const slidesContainer =
    document.getElementById("slidesContainer");

const slideCounter =
    document.getElementById("slideCounter");


/* ==================================
   CREATE MAIN CAROUSEL IMAGES
================================== */

slidesContainer.innerHTML = projects.map(project => {

    return `

        <div class="carousel-slide">

            <img src="${project.image}"
                 alt="${project.title}">

            <div class="carousel-overlay">

                <span class="carousel-category">
                    ${project.category}
                </span>

                <h2>${project.title}</h2>

                <p>${project.description}</p>

            </div>

        </div>

    `;

}).join("");


/* ==================================
   CREATE SMALL THUMBNAIL IMAGES
================================== */

thumbnailContainer.innerHTML = projects.map((project, index) => {

    return `

        <div class="thumbnail"
             data-index="${index}"
             tabindex="0"
             role="button"
             aria-label="View ${project.title}">

            <img src="${project.image}"
                 alt="${project.title}">

        </div>

    `;

}).join("");


/* ==================================
   GET ALL SLIDES AND THUMBNAILS
================================== */

const slides =
    document.querySelectorAll(".carousel-slide");

const thumbnails =
    document.querySelectorAll(".thumbnail");


/* ==================================
   DISPLAY SELECTED IMAGE
================================== */

function showSlide(index) {

    if (index >= projects.length) {
        index = 0;
    }

    if (index < 0) {
        index = projects.length - 1;
    }

    currentIndex = index;


    // Remove previous active image

    slides.forEach(slide => {
        slide.classList.remove("active");
    });


    // Remove previous selected thumbnail

    thumbnails.forEach(thumbnail => {
        thumbnail.classList.remove("active");
        thumbnail.removeAttribute("aria-current");
    });


    // Display selected image

    slides[currentIndex].classList.add("active");


    // Highlight selected thumbnail

    thumbnails[currentIndex].classList.add("active");
    thumbnails[currentIndex].setAttribute("aria-current", "true");


    // Update image counter

    slideCounter.textContent =
        `${String(currentIndex + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`;

}


/* ==================================
   NEXT IMAGE
================================== */

function nextSlide() {

    showSlide(currentIndex + 1);

    resetTimer();

}


/* ==================================
   PREVIOUS IMAGE
================================== */

function previousSlide() {

    showSlide(currentIndex - 1);

    resetTimer();

}


/* ==================================
   ARROW BUTTON EVENTS
================================== */

document.getElementById("nextBtn")
    .addEventListener("click", nextSlide);

document.getElementById("prevBtn")
    .addEventListener("click", previousSlide);


/* ==================================
   THUMBNAIL CLICK EVENTS
================================== */

thumbnails.forEach((thumbnail, index) => {

    thumbnail.addEventListener("click", () => {

        showSlide(index);

        resetTimer();

    });

    thumbnail.addEventListener("keydown", event => {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();

            showSlide(index);

            resetTimer();

        }

    });

});


/* ==================================
   AUTOMATIC IMAGE CHANGE
================================== */

function startTimer() {

    slideTimer = setInterval(() => {

        showSlide(currentIndex + 1);

    }, 4000);

}


/* ==================================
   RESET AUTOMATIC TIMER
================================== */

function resetTimer() {

    clearInterval(slideTimer);

    startTimer();

}


/* ==================================
   INITIAL DISPLAY
================================== */

showSlide(0);

startTimer();
