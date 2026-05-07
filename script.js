// REGISTER

async function registerUser(event) {

    event.preventDefault();

    const user = {

        name: document.getElementById("name").value,

        email: document.getElementById("email").value,

        password: document.getElementById("password").value
    };

    const response = await fetch(
        "http://localhost:8080/register",

        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(user)
        }
    );

    const data = await response.text();

    alert(data);
}

// LOGIN

async function loginUser(event) {

    event.preventDefault();

    const user = {

        email: document.getElementById("loginEmail").value,

        password: document.getElementById("loginPassword").value
    };

    const response = await fetch(
        "http://localhost:8080/login",

        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(user)
        }
    );

    const data = await response.text();

    alert(data);
}

// FORGOT PASSWORD

async function forgotPassword(event) {

    event.preventDefault();

    const user = {

        email: document.getElementById("forgotEmail").value
    };

    const response = await fetch(
        "http://localhost:8080/forgot",

        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(user)
        }
    );

    const data = await response.text();

    alert(data);
}
async function resetPassword(event) {

    event.preventDefault();

    // Get values

    const email =
        document.getElementById("email").value;

    const newPassword =
        document.getElementById("newPassword").value;

    const confirmPassword =
        document.getElementById("confirmPassword").value;

    // Check password match

    if(newPassword !== confirmPassword) {

        alert("Passwords do not match!");

        return;
    }

    // Create object

    const user = {

        email: email,

        password: newPassword
    };

    // Send to backend

    const response = await fetch(
        "http://localhost:8080/forgot",

        {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(user)
        }
    );

    const data = await response.text();

    alert(data);

    // Redirect after success

    if(data === "Password Updated Successfully") {

        window.location.href = "login.html";
    }
}