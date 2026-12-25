const fields = document.querySelectorAll("form > div")
fields.forEach(element => {

    element.querySelector("input").addEventListener("input", event => {
        const errorText = event.target.parentElement.querySelector("span")
        errorText.className = "error active";

        if (event.target.validity.valid) {
            errorText.textContent = "";
            errorText.className = "error inactive";
        } else if (event.target.validity.valueMissing) {
            errorText.textContent =  "This is a required question, please enter a value"
        }
    })
});



const email = document.querySelector("#email")

email.addEventListener("input", event => {
    const errorText = event.target.parentElement.querySelector("span")

    if (event.target.validity.typeMismatch) {
        errorText.textContent =  "A valid email address is required"
        errorText.className = "error active";
    }
})


const confirmPassword = document.querySelector("#confirm-password")
const password = document.querySelector("#password")
const form = document.querySelector("form")

confirmPassword.addEventListener("input", event => {
    const errorText = event.target.parentElement.querySelector("span")

    if (form.elements["confirm-password"].value !== form.elements["password"].value) {
        errorText.textContent =  "Passwords do not match"
        errorText.className = "error active";
    } else {
        errorText.className = "error inactive";
    }
})


password.addEventListener("input", event => {
    const errorText = confirmPassword.parentElement.querySelector("span")

    if (form.elements["confirm-password"].value !== form.elements["password"].value) {
        errorText.textContent =  "Passwords do not match"
        errorText.className = "error active";
    } else {
        errorText.className = "error inactive";
    }
})