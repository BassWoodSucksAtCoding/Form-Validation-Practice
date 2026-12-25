
const email = document.querySelector("#email")

email.addEventListener("input", event => {
    const errorText = email.parentElement.querySelector("span")
    errorText.className = "error active";

    if (email.validity.valid) {
        errorText.textContent = "";
        errorText.className = "error inactive";
    } else if (email.validity.typeMismatch) {
        errorText.textContent =  "A valid email address is required"
    } else if (email.validity.valueMissing) {
        errorText.textContent =  "This is a required question, please enter a value"
    }
})
