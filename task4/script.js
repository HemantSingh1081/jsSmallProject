const form = document.getElementById("myForm");
const nameInput = document.getElementById("name");
const passwordInput = document.getElementById("password");
const message = document.getElementById("message");

form.addEventListener("submit", function(e) {
    e.preventDefault(); 

    if (nameInput.value === "" || passwordInput.value === "") {
        message.textContent = "All fields are required!";
        message.className = "error";
    } else {
        message.textContent = "Form submitted successfully!";
        message.className = "success";
    }
});

