
const items = document.querySelectorAll(".gallery-item");
const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");

const count = document.getElementById("count");
const imageCount = document.getElementById("imageCount");

let currentImages = [];
let currentIndex = 0;
let zoom = 1;

// Get visible images
function getImages() {
    currentImages = Array.from(items).filter(item => {
        return !item.classList.contains("hide");
    });
}

// Open and show image
function showImage() {
    const img = currentImages[currentIndex].querySelector("img");

    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;

    imageCount.textContent =
        `${currentIndex + 1} / ${currentImages.length}`;

    resetZoom();
}

// Open lightbox
items.forEach(item => {
    item.addEventListener("click", function () {
        getImages();
        currentIndex = currentImages.indexOf(item);

        lightbox.classList.add("show");
        showImage();
    });
});

// Next image
document.getElementById("next").addEventListener("click", function () {
    currentIndex++;

    if (currentIndex >= currentImages.length) {
        currentIndex = 0;
    }

    showImage();
});

// Previous image
document.getElementById("prev").addEventListener("click", function () {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = currentImages.length - 1;
    }

    showImage();
});

// Close lightbox
function closeLightbox() {
    lightbox.classList.remove("show");
}

document.getElementById("close").addEventListener("click", closeLightbox);

// Click outside image to close
lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Zoom In
document.getElementById("zoomIn").addEventListener("click", function () {
    if (zoom < 3) {
        zoom += 0.2;
        lightboxImg.style.transform = `scale(${zoom})`;
    }
});

// Zoom Out
document.getElementById("zoomOut").addEventListener("click", function () {
    if (zoom > 1) {
        zoom -= 0.2;
        lightboxImg.style.transform = `scale(${zoom})`;
    }
});

// Reset Zoom
function resetZoom() {
    zoom = 1;
    lightboxImg.style.transform = "scale(1)";
}

document.getElementById("zoomReset").addEventListener("click", resetZoom);

// Category Filters
filterButtons.forEach(button => {
    button.addEventListener("click", function () {

        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const category = button.dataset.filter;
        let visible = 0;

        items.forEach(item => {
            if (category === "all" || item.dataset.category === category) {
                item.classList.remove("hide");
                visible++;
            } else {
                item.classList.add("hide");
            }
        });

        count.textContent = `Showing ${visible} images`;
    });
});

// Dark Mode
document.getElementById("themeBtn").addEventListener("click", function () {
    document.body.classList.toggle("dark");

    this.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// Keyboard Controls
document.addEventListener("keydown", function (e) {
    if (!lightbox.classList.contains("show")) return;

    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") document.getElementById("next").click();
    if (e.key === "ArrowLeft") document.getElementById("prev").click();
    if (e.key === "+") document.getElementById("zoomIn").click();
    if (e.key === "-") document.getElementById("zoomOut").click();
});
