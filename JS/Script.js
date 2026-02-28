// Welcome Name
let userName = prompt("Enter your name:");
document.getElementById("welcome").innerText = "Hi " + userName;

// Form Validation
document.getElementById("messageForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let message = document.getElementById("messageText").value;

    if (name === "" || email === "" || phone === "" || message === "") {
        alert("Please fill all fields!");
        return;
    }

    document.getElementById("result").innerHTML = `
        <h3>Submitted Data:</h3>
        Name: ${name} <br>
        Email: ${email} <br>
        Phone: ${phone} <br>
        Message: ${message}
    `;
});