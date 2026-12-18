
// ===================================
// HIDDEN MANNA BAKEHOUSE
// JAVASCRIPT FEATURES
// ===================================


// MOBILE NAVIGATION
const nav = document.querySelector("nav");

if (nav) {
    const menuButton = document.createElement("button");

    menuButton.textContent = "☰ Menu";
    menuButton.classList.add("menu-toggle");
    menuButton.setAttribute("aria-expanded", "false");

    nav.parentElement.insertBefore(menuButton, nav);

    menuButton.addEventListener("click", function () {
        nav.classList.toggle("nav-open");

        const isOpen = nav.classList.contains("nav-open");

        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.textContent = isOpen ? "✕ Close" : "☰ Menu";
    });
}



// FEATURE 2: ORDER FORM VALIDATION

const orderForm = document.querySelector(".order-form");

if (orderForm) {

    orderForm.addEventListener("submit", function (event) {

        // Prevent submission if information is incorrect
        event.preventDefault();

        // Check that all required fields are completed
        if (!orderForm.checkValidity()) {

            orderForm.reportValidity();

            return;

        }

        // Check that quantity is at least 1
        const quantity = document.getElementById("quantity");

        if (Number(quantity.value) < 1) {

            alert("Please enter a valid quantity.");

            quantity.focus();

            return;

        }

        // Display confirmation message
        alert("Your order request has been checked successfully! Thank you for choosing Hidden Manna Bakehouse.");

        // Clear the form
        orderForm.reset();

    });

}
