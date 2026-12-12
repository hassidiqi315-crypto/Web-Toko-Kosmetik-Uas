
function getCurrentUser() {

    return JSON.parse(
        localStorage.getItem("glowbeauty-session")
    );

}

// Memeriksa login
function requireLogin() {

    const currentPage = window.location.pathname
        .split("/")
        .pop();

    const publicPages = [
        "login.html",
        "register.html"
    ];

    if (!publicPages.includes(currentPage) && !getCurrentUser()) {

        window.location.replace("login.html");

    }

}

// Logout pengguna
function logout() {

    localStorage.removeItem("glowbeauty-session");

    window.location.replace("login.html");

}

document.addEventListener("DOMContentLoaded", function () {

    requireLogin();

    const user = getCurrentUser();

    document.querySelectorAll(".user-greeting").forEach(element => {

        if (user) {
            element.textContent = "Hai, " + user.name;
        }

    });

    document.querySelectorAll(".logout-button").forEach(button => {

        button.addEventListener("click", logout);

    });

});
