
const email = document.querySelector("#email")

email.addEventListener("input", event => {
    const errorText = event.target.parentElement.querySelector("span")
    errorText.className = "error active";

    if (event.target.validity.valid) {
        errorText.textContent = "";
        errorText.className = "error inactive";
    } else if (event.target.validity.typeMismatch) {
        errorText.textContent =  "A valid email address is required"
    } else if (event.target.validity.valueMissing) {
        errorText.textContent =  "This is a required question, please enter a value"
    }
})


const country = document.querySelector("#country")

country.addEventListener("input", event => {
    const errorText = event.target.parentElement.querySelector("span")
    errorText.className = "error active";

    if (event.target.validity.valid) {
        errorText.textContent = "";
        errorText.className = "error inactive";
    } else if (event.target.validity.valueMissing) {
        errorText.textContent =  "This is a required question, please enter a value"
    }
})

const postalCode = document.querySelector("#post-code")

postalCode.addEventListener("input", event => {
    const errorText = event.target.parentElement.querySelector("span")
    errorText.className = "error active";

    if (event.target.validity.valid) {
        errorText.textContent = "";
        errorText.className = "error inactive";
    } else if (event.target.validity.valueMissing) {
        errorText.textContent =  "This is a required question, please enter a value"
    }
})

const password = document.querySelector("#password")

password.addEventListener("input", event => {
    const errorText = event.target.parentElement.querySelector("span")
    errorText.className = "error active";

    if (event.target.validity.valid) {
        errorText.textContent = "";
        errorText.className = "error inactive";
    } else if (event.target.validity.valueMissing) {
        errorText.textContent =  "This is a required question, please enter a value"
    }
})

const confirmPassword = document.querySelector("#confirm-password")

confirmPassword.addEventListener("input", event => {
    const errorText = event.target.parentElement.querySelector("span")
    errorText.className = "error active";

    if (event.target.validity.valid) {
        errorText.textContent = "";
        errorText.className = "error inactive";
    } else if (event.target.validity.valueMissing) {
        errorText.textContent =  "This is a required question, please enter a value"
    }
})