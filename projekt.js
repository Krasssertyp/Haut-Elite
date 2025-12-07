
if (localStorage.getItem("demo_loggedin") !== "yes") {
    window.location.href = "login.html";
}

function logout() {
    localStorage.removeItem("demo_loggedin");
    window.location.href = "login.html";
}

