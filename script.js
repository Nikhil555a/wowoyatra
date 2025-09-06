// Navbar scroll effect
const header = document.getElementById("header");
window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 50);
});

// Navbar toggle
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");
hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    hamburger.classList.toggle("active");
});

// Hero slider
const slides = document.querySelectorAll(".slide");
const dotsContainer = document.getElementById("dots");
let currentIndex = 0;
slides.forEach((_, i) => {
    const dot = document.createElement("span");
    dot.classList.add("dot");
    if (i === 0) dot.classList.add("active");
    dot.addEventListener("click", () => goToSlide(i));
    dotsContainer.appendChild(dot);
});
const dots = document.querySelectorAll(".dot");
function updateSlider() {
    slides.forEach((s, i) => s.classList.toggle("active", i === currentIndex));
    dots.forEach((d, i) => d.classList.toggle("active", i === currentIndex));
}
function nextSlide() { currentIndex = (currentIndex + 1) % slides.length; updateSlider(); }
function prevSlide() { currentIndex = (currentIndex - 1 + slides.length) % slides.length; updateSlider(); }
function goToSlide(i) { currentIndex = i; updateSlider(); }
setInterval(nextSlide, 3000);

// About slider
const aboutSlides = document.querySelectorAll(".about-slide");
let aboutIndex = 0;
function updateAbout() {
    aboutSlides.forEach((s, i) => s.classList.toggle("active", i === aboutIndex));
}
function nextAbout() { aboutIndex = (aboutIndex + 1) % aboutSlides.length; updateAbout(); }
function prevAbout() { aboutIndex = (aboutIndex - 1 + aboutSlides.length) % aboutSlides.length; updateAbout(); }
setInterval(nextAbout, 4000);

// Booking Form JS
const form = document.getElementById("bookingForm");
const popup = document.getElementById("popup");
form.addEventListener("submit", function (e) {
    e.preventDefault();
    let checkin = document.getElementById("checkin").value;
    let checkout = document.getElementById("checkout").value;
    if (checkout <= checkin) {
        alert("Check-out date must be after Check-in date!");
        return;
    }
    popup.style.display = "flex";
});
function closePopup() {
    popup.style.display = "none";
    form.reset();
}

// Book Now buttons scroll to booking form
document.querySelectorAll(".btn.book").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelector("#booking").scrollIntoView({ behavior: "smooth" });
    });
});