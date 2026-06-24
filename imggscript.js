// Select elements
let button = document.getElementById("changeBtn");
let image = document.getElementById("myImage");

// Function to change image
function changeImage() {
    // Use if/else condition
    if (image.src.includes("Screenshot 2026-05-12 113227.png")) {
        image.src = "img2.png";
        button.textContent = "Show Image 1";
    } else {
        image.src = "Screenshot 2026-05-12 113227.png";
        button.textContent = "Show Image 2";
    }
}

// Add click event
button.addEventListener("click", changeImage);