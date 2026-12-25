const fields = document.querySelectorAll("form > div")
fields.forEach(element => {
    const input = element.querySelector("input")
    if (!input) {
        return
    }
    input.addEventListener("input", event => {
        const errorText = event.target.parentElement.querySelector("span")
        errorText.className = "error active";

        if (event.target.validity.valid) {
            errorText.textContent = "";
            errorText.className = "error inactive";
            event.target.classList.remove("nomatch")
        } else if (event.target.validity.valueMissing) {
            errorText.textContent =  "This is a required question, please enter a value"
            event.target.classList.add("nomatch")
        }
    })
});



const email = document.querySelector("#email")

email.addEventListener("input", event => {
    const errorText = event.target.parentElement.querySelector("span")

    if (event.target.validity.typeMismatch) {
        errorText.textContent =  "A valid email address is required"
        errorText.className = "error active";
        email.classList.add("nomatch")
    } else {
        email.classList.remove("nomatch")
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

        confirmPassword.classList.add("nomatch")
        password.classList.add("nomatch")
    } else {
        errorText.className = "error inactive";

        confirmPassword.classList.remove("nomatch")
        password.classList.remove("nomatch")
    }
})


password.addEventListener("input", event => {
    const errorText = confirmPassword.parentElement.querySelector("span")

    if (form.elements["confirm-password"].value !== form.elements["password"].value) {
        errorText.textContent =  "Passwords do not match"
        errorText.className = "error active";

        confirmPassword.classList.add("nomatch")
        password.classList.add("nomatch")
    } else {
        errorText.className = "error inactive";

        confirmPassword.classList.remove("nomatch")
        password.classList.remove("nomatch")
    }
})

const submit = document.querySelector("button")
submit.addEventListener("click", event => {
    let allValid = true

    fields.forEach(element => {
        const span = element.querySelector("span")
        if (!span.classList.contains("inactive")) {
            allValid = false
            return
        }
    })

    if (allValid) {
        const submitText = submit.parentElement.querySelector("span")
        submitText.classList.remove("inactive")
    }
    
})