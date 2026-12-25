const fields = document.querySelectorAll("form > div")
fields.forEach(element => {

    element.addEventListener("input", event => {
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
    errorText.className = "error active";

    if (event.target.validity.typeMismatch) {
        errorText.textContent =  "A valid email address is required"
    }
})
