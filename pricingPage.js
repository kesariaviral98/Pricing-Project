const basicPrice = document.getElementById("basic-price");
const professionalPrice = document.getElementById("professional-price");
const masterPrice = document.getElementById("master-price");
const checkBox = document.getElementById("checkbox");

function changePrice() {
    if (checkBox.checked) {
        basicPrice.textContent = 19.99;
        professionalPrice.textContent = 24.99;
        masterPrice.textContent = 39.99;
    } else {
        basicPrice.textContent = 199.99;
        professionalPrice.textContent = 249.99;
        masterPrice.textContent = 399.99;
    }
}

// Call function on spacebar press
document.addEventListener("keydown", function (event) {
    if (event.code === "Space") {
        event.preventDefault(); // Prevent page scroll
        checkBox.checked = !checkBox.checked; // Toggle checkbox
        changePrice(); // Call function
    }
});