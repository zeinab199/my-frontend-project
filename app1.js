//variables
const sendBtn = document.querySelector("#send-btn"),
    name = document.querySelector("#name"),
    email = document.querySelector("#email"),
    message = document.querySelector("#message"),
    resetBtn = document.querySelector("#reset-btn"),
    form = document.querySelector(".input-group")


//eventListeners
eventListeners();
function eventListeners() {
    //app initialization
    document.addEventListener("DOMContentLoaded", appInit)
    //validating fields
    name.addEventListener("blur", validateField)
    email.addEventListener("blur", validateField)
    message.addEventListener("blur", validateField)

    //reset btn
    resetBtn.addEventListener("click", resetForm)

    //submit form and show gif
    form.addEventListener("submit", submitForm)

}

//functions
function appInit() {
    //disabled send button on load
    sendBtn.disabled = true;
}
//sending email and submit the form
function submitForm(e) {
    e.preventDefault()
    const spinner = document.getElementById("spinner")
    spinner.style.display = "block"
    //make second gif
    const sendEmailImg = document.createElement("img")
    sendEmailImg.src = "../images/theme/mail.gif"
    sendEmailImg.style.display = "block"
    console.log(sendEmailImg)

    //show that the email has been send
    setTimeout(function () {
        //hide first spinner
        spinner.style.display = "none"

        //append image to the html
        const loaders = document.querySelector("#loaders")
        loaders.appendChild(sendEmailImg)

        //reset and remove
        sendTimeout(function () {
            resetForm()
            sendEmailImg.remove()
        }, 5000);

    }, 3000);
}

//validating fields of form
function validateField() {
    //validate length of fields
    validateLength(this)
    //validate email field
    if (this.type === "email") {
        //console.log("email")
        validateEmail(this)
    }
    let error = document.querySelectorAll(".error")
    //console.log(error)
    if (email.value !== "" && name.value !== "" && message.value !== "") {
        if (error.length === 0) {
            sendBtn.disabled = false
        }
    }

}
//validate Length of fields
function validateLength(field) {
    //console.log(field.value)
    if (field.value.length > 0) {
        //console.log("true")
        field.style.borderBottomColor = "green"
        field.classList.remove("error")
    } else {
        //console.log("false")
        field.style.borderBottomColor = "red"
        field.classList.add("error")
    }
}
//validate email field contains @
function validateEmail(field) {
    //console.log(field.value)
    const emailText = field.value
    if (emailText.includes("@")) {
        //console.log("true")
        field.style.borderBottomColor = "green"
        field.classList.remove("error")
    } else {
        //console.log("false")
        field.style.borderBottomColor = "red"
        field.classList.add("error")
    }
}
//reset form with button
function resetForm() {
    form.reset();
    console.log(form)
}