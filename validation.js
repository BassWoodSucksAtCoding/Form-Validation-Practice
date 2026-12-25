function showError(node, text) {
    const errorText = node.parentElement.querySelector("span")
    errorText.textContent = text
}

const email = document.querySelector("#email")

email.addEventListener("input", event => {
    if (email.validity.typeMismatch) {
        showError(email, "A valid email address is required")
    } else if (email.validity.valueMissing) {
        showError(email, "This is a required question, please enter a value")
    }
})
