
// ==================================
// MOBILE NAVIGATION MENU
// ==================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });
});


// ==================================
// PROJECT CATEGORY FILTER
// ==================================

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const filter = button.dataset.filter;

        projectCards.forEach(card => {
            if (
                filter === "all" ||
                card.dataset.category === filter
            ) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        });

    });
});


// ==================================
// PROJECT DETAILS POPUP
// ==================================

const projectModal = document.getElementById("projectModal");
const closeModal = document.getElementById("closeModal");

const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalLocation = document.getElementById("modalLocation");
const modalDescription = document.getElementById("modalDescription");

const modalEnquiry = document.getElementById("modalEnquiry");


// OPEN PROJECT DETAILS
document.querySelectorAll(".view-project").forEach(button => {

    button.addEventListener("click", () => {

        const card = button.closest(".project-card");

        const projectImage = card.querySelector("img").src;

        modalImage.src = projectImage;
        modalTitle.textContent = card.dataset.title;

        modalLocation.textContent =
            "Location: " + card.dataset.location;

        modalDescription.textContent =
            card.dataset.description;

        projectModal.classList.add("show");

        document.body.style.overflow = "hidden";

    });

});


// CLOSE PROJECT POPUP
function closeProjectModal() {

    projectModal.classList.remove("show");

    document.body.style.overflow = "auto";

}


// CLOSE BUTTON
closeModal.addEventListener("click", closeProjectModal);


// CLICK OUTSIDE POPUP TO CLOSE
projectModal.addEventListener("click", event => {

    if (event.target === projectModal) {
        closeProjectModal();
    }

});


// CLOSE POPUP WHEN CLICKING ENQUIRY
modalEnquiry.addEventListener("click", () => {

    closeProjectModal();

});


// CLOSE POPUP USING ESCAPE KEY
document.addEventListener("keydown", event => {

    if (
        event.key === "Escape" &&
        projectModal.classList.contains("show")
    ) {
        closeProjectModal();
    }

});


// ==================================
// CONTACT FORM ELEMENTS
// ==================================

const contactForm = document.getElementById("contactForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const serviceInput = document.getElementById("service");
const messageInput = document.getElementById("message");


// ==================================
// VALIDATION PATTERNS
// ==================================

const phonePattern = /^[6-9][0-9]{9}$/;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


// ==================================
// DISPLAY ERROR MESSAGE
// ==================================

function showError(input, errorId, message) {

    document.getElementById(errorId).textContent = message;

    input.classList.add("input-error");

}


// ==================================
// CLEAR ERROR MESSAGE
// ==================================

function clearError(input, errorId) {

    document.getElementById(errorId).textContent = "";

    input.classList.remove("input-error");

}


// ==================================
// PHONE NUMBER VALIDATION
// ==================================

phoneInput.addEventListener("input", () => {

    phoneInput.value = phoneInput.value
        .replace(/\D/g, "")
        .slice(0, 10);

    const phone = phoneInput.value;

    if (phone === "") {

        clearError(phoneInput, "phoneError");

    } else if (!phonePattern.test(phone)) {

        showError(
            phoneInput,
            "phoneError",
            "Enter a valid 10-digit mobile number starting with 6, 7, 8 or 9."
        );

    } else {

        clearError(phoneInput, "phoneError");

    }

});


// ==================================
// NAME VALIDATION
// ==================================

nameInput.addEventListener("input", () => {

    if (nameInput.value.trim().length < 3) {

        showError(
            nameInput,
            "nameError",
            "Name must contain at least 3 characters."
        );

    } else {

        clearError(nameInput, "nameError");

    }

});


// ==================================
// EMAIL VALIDATION
// ==================================

emailInput.addEventListener("input", () => {

    if (!emailPattern.test(emailInput.value.trim())) {

        showError(
            emailInput,
            "emailError",
            "Please enter a valid email address."
        );

    } else {

        clearError(emailInput, "emailError");

    }

});


// ==================================
// WHATSAPP CONTACT FORM SUBMISSION
// ==================================

// Your Aarche Studio WhatsApp number
// Country code + number, without + or spaces

const whatsappNumber = "918148649397";


contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let isValid = true;


    // NAME VALIDATION
    if (nameInput.value.trim().length < 3) {

        showError(
            nameInput,
            "nameError",
            "Please enter a valid name."
        );

        isValid = false;

    } else {

        clearError(nameInput, "nameError");

    }


    // EMAIL VALIDATION
    if (!emailPattern.test(emailInput.value.trim())) {

        showError(
            emailInput,
            "emailError",
            "Please enter a valid email address."
        );

        isValid = false;

    } else {

        clearError(emailInput, "emailError");

    }


    // PHONE VALIDATION
    if (!phonePattern.test(phoneInput.value.trim())) {

        showError(
            phoneInput,
            "phoneError",
            "Enter a valid 10-digit Indian mobile number."
        );

        isValid = false;

    } else {

        clearError(phoneInput, "phoneError");

    }


    // SERVICE VALIDATION
    if (serviceInput.value === "") {

        showError(
            serviceInput,
            "serviceError",
            "Please select a service."
        );

        isValid = false;

    } else {

        clearError(serviceInput, "serviceError");

    }


    // MESSAGE VALIDATION
    if (messageInput.value.trim().length < 10) {

        showError(
            messageInput,
            "messageError",
            "Please enter at least 10 characters."
        );

        isValid = false;

    } else {

        clearError(messageInput, "messageError");

    }


    // STOP IF FORM IS INVALID
    if (!isValid) {
        return;
    }


    // ==================================
    // COLLECT CUSTOMER INFORMATION
    // ==================================

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const service = serviceInput.value;
    const message = messageInput.value.trim();


    // ==================================
    // CREATE WHATSAPP MESSAGE
    // ==================================

    const whatsappMessage =
`NEW ENQUIRY - AARCHE STUDIO

Customer Name: ${name}

Email Address: ${email}

Phone Number: ${phone}

Service Interested In: ${service}

Project Details:
${message}

Thank you!`;


    const encodedMessage = encodeURIComponent(whatsappMessage);


    // ==================================
    // DETECT MOBILE OR DESKTOP
    // ==================================

    const userAgent = navigator.userAgent || "";

    const isMobile =
        /Android|iPhone|iPod|iPad|Mobile/i.test(userAgent) ||
        (navigator.userAgentData && navigator.userAgentData.mobile);


    // ==================================
    // OPEN WHATSAPP
    // ==================================

    let whatsappURL;

    if (isMobile) {

        // MOBILE: Open WhatsApp app when installed
        whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    } else {

        // LAPTOP / DESKTOP: Open WhatsApp Web
        whatsappURL =
            `https://web.whatsapp.com/send?phone=${whatsappNumber}&text=${encodedMessage}`;

    }

    // Redirect to WhatsApp
    window.location.href = whatsappURL;

});


// ==================================
// SCROLL REVEAL ANIMATION
// ==================================

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});


revealElements.forEach(element => {

    observer.observe(element);

});
