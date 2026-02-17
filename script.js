/* ================= USER DATA ================= */

const users = [
    {
        id: 1,
        username: "student1",
        password: "1234",
        role: "student",
        isLocked: false,
        failedAttempts: 0
    },
    {
        id: 2,
        username: "admin",
        password: "admin123",
        role: "admin",
        isLocked: false,
        failedAttempts: 0
    }
];


/* ================= SELECT ELEMENTS ================= */

const loginForm = document.getElementById("loginForm");
const loginBox = document.getElementById("loginBox");
const dashboard = document.getElementById("dashboard");

const errorMsg = document.getElementById("errorMsg");
const welcomeMsg = document.getElementById("welcomeMsg");

const logoutBtn = document.getElementById("logoutBtn");


/* ================= SESSION FUNCTIONS ================= */

const saveSession = (user) => {
    localStorage.setItem("sessionUser", JSON.stringify(user));
};

const getSession = () => {
    return JSON.parse(localStorage.getItem("sessionUser"));
};

const clearSession = () => {
    localStorage.removeItem("sessionUser");
};


/* ================= UI FUNCTIONS ================= */

const showDashboard = (user) => {

    loginBox.classList.add("hidden");
    dashboard.classList.remove("hidden");

    welcomeMsg.textContent =
        `Welcome ${user.username} (${user.role.toUpperCase()})`;
};


const showLogin = () => {

    loginBox.classList.remove("hidden");
    dashboard.classList.add("hidden");
};


/* ================= LOGIN FUNCTION ================= */

const handleLogin = (event) => {

    event.preventDefault();

    errorMsg.textContent = "";

    const username =
        document.getElementById("username").value.trim();

    const password =
        document.getElementById("password").value.trim();


    /* Validation */

    if (!username || !password) {
        errorMsg.textContent = "Please fill all fields";
        return;
    }


    /* Find User */

    const user = users.find(u => u.username === username);


    if (!user) {
        errorMsg.textContent = "Invalid Username";
        return;
    }


    if (user.isLocked) {
        errorMsg.textContent = "Account Locked";
        return;
    }


    /* Check Password */

    if (user.password === password) {

        user.failedAttempts = 0;

        saveSession(user);

        showDashboard(user);

    } else {

        user.failedAttempts++;

        if (user.failedAttempts >= 3) {

            user.isLocked = true;

            errorMsg.textContent =
                "Account Locked After 3 Failed Attempts";

        } else {

            errorMsg.textContent =
                `Wrong Password (${3 - user.failedAttempts} tries left)`;
        }
    }

};


/* ================= LOGOUT ================= */

const handleLogout = () => {

    clearSession();

    showLogin();
};


/* ================= EVENT LISTENERS ================= */

loginForm.addEventListener("submit", handleLogin);

logoutBtn.addEventListener("click", handleLogout);


/* ================= AUTO LOGIN ================= */

window.addEventListener("load", () => {

    const session = getSession();

    if (session) {

        showDashboard(session);

    }

});
