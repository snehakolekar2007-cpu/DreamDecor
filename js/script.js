
/* ==========================================
   DECORDREAM - COMPLETE JAVASCRIPT
========================================== */


/* ==========================================
   1. COMMON FUNCTIONS
========================================== */

// Footer year
document.querySelectorAll(".current-year").forEach(element => {
    element.textContent = new Date().getFullYear();
});

// Email validation
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Password validation
function isValidPassword(password) {
    const pattern =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    return pattern.test(password);
}

// Show error
function showError(fieldId, message) {
    const error = document.getElementById(fieldId + "Error");

    if (error) {
        error.textContent = message;
        error.style.color = "red";
    }
}

// Clear error
function clearError(fieldId) {
    const error = document.getElementById(fieldId + "Error");

    if (error) {
        error.textContent = "";
    }
}

// Show form message
function showFormMessage(elementId, message, type) {
    const element = document.getElementById(elementId);

    if (element) {
        element.textContent = message;
        element.className = "form-message text-center mt-3 " + type;
    }
}


/* ==========================================
   2. USER ACCOUNT STORAGE
========================================== */

// Get registered users
function getUsers() {
    try {
        return JSON.parse(localStorage.getItem("decorDreamUsers")) || [];
    } catch (error) {
        return [];
    }
}

// Save registered users
function saveUsers(users) {
    localStorage.setItem("decorDreamUsers", JSON.stringify(users));
}

// Get currently logged-in user
function getCurrentUser() {
    try {
        return JSON.parse(localStorage.getItem("decorDreamCurrentUser"));
    } catch (error) {
        return null;
    }
}


/* ==========================================
   3. LOGIN AND REGISTER TABS
========================================== */

const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const authHeading = document.getElementById("authHeading");
const authDescription = document.getElementById("authDescription");

function openLoginForm() {

    if (!loginForm || !registerForm) return;

    loginForm.classList.remove("d-none");
    registerForm.classList.add("d-none");

    loginTab.classList.add("active");
    registerTab.classList.remove("active");

    if (authHeading) {
        authHeading.textContent = "Welcome Back!";
    }

    if (authDescription) {
        authDescription.textContent =
            "Login to explore beautiful home designs.";
    }
}

function openRegisterForm() {

    if (!loginForm || !registerForm) return;

    registerForm.classList.remove("d-none");
    loginForm.classList.add("d-none");

    registerTab.classList.add("active");
    loginTab.classList.remove("active");

    if (authHeading) {
        authHeading.textContent = "Create Account";
    }

    if (authDescription) {
        authDescription.textContent =
            "Join DecorDream and discover beautiful spaces.";
    }
}

if (loginTab) {
    loginTab.addEventListener("click", openLoginForm);
}

if (registerTab) {
    registerTab.addEventListener("click", openRegisterForm);
}

const showRegister = document.getElementById("showRegister");
const showLogin = document.getElementById("showLogin");

if (showRegister) {
    showRegister.addEventListener("click", function (event) {
        event.preventDefault();
        openRegisterForm();
    });
}

if (showLogin) {
    showLogin.addEventListener("click", function (event) {
        event.preventDefault();
        openLoginForm();
    });
}


/* ==========================================
   4. SHOW / HIDE PASSWORD
========================================== */

const passwordButtons = document.querySelectorAll(".password-toggle");

passwordButtons.forEach(button => {

    button.addEventListener("click", function () {

        const targetId = this.dataset.target;
        const passwordInput = document.getElementById(targetId);

        if (!passwordInput) return;

        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            this.textContent = "Hide";
        } else {
            passwordInput.type = "password";
            this.textContent = "Show";
        }

    });

});


/* ==========================================
   5. REGISTER FORM
========================================== */

if (registerForm) {

    registerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("registerName").value.trim();
        const email = document.getElementById("registerEmail").value.trim().toLowerCase();
        const phone = document.getElementById("registerPhone").value.trim();
        const password = document.getElementById("registerPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        let isValid = true;

        // Name validation
        if (!/^[A-Za-z ]{3,}$/.test(name)) {
            showError("registerName", "Enter a valid name with at least 3 letters.");
            isValid = false;
        } else {
            clearError("registerName");
        }

        // Email validation
        if (!isValidEmail(email)) {
            showError("registerEmail", "Enter a valid email address.");
            isValid = false;
        } else {
            clearError("registerEmail");
        }

        // Phone validation
        if (!/^[6-9]\d{9}$/.test(phone)) {
            showError("registerPhone", "Enter a valid 10-digit mobile number.");
            isValid = false;
        } else {
            clearError("registerPhone");
        }

        // Password validation
        if (!isValidPassword(password)) {
            showError(
                "registerPassword",
                "Password needs 8 characters, uppercase, lowercase, number and special character."
            );
            isValid = false;
        } else {
            clearError("registerPassword");
        }

        // Confirm password
        if (password !== confirmPassword) {
            showError("confirmPassword", "Passwords do not match.");
            isValid = false;
        } else {
            clearError("confirmPassword");
        }

        if (!isValid) return;

        // Check existing email
        const users = getUsers();

        const existingUser = users.find(user => user.email === email);

        if (existingUser) {
            showError("registerEmail", "This email is already registered. Please login.");
            return;
        }

        // Create new user
        const newUser = {
            id: Date.now(),
            name: name,
            email: email,
            phone: phone,
            password: password
        };

        users.push(newUser);

        saveUsers(users);

        showFormMessage(
            "registerMessage",
            "Registration successful! Please login with your account.",
            "text-success"
        );

        registerForm.reset();

        // Switch to login
        openLoginForm();

        document.getElementById("loginEmail").value = email;

        showFormMessage(
            "loginMessage",
            "Account created successfully. Now login!",
            "text-success"
        );

    });

}


/* ==========================================
   6. LOGIN FORM
========================================== */

if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;

        let isValid = true;

        // Email validation
        if (!isValidEmail(email)) {
            showError("loginEmail", "Please enter a valid email address.");
            isValid = false;
        } else {
            clearError("loginEmail");
        }

        // Password validation
        if (password.length < 8) {
            showError("loginPassword", "Password must contain at least 8 characters.");
            isValid = false;
        } else {
            clearError("loginPassword");
        }

        if (!isValid) return;

        // Find registered user
        const users = getUsers();

        const matchedUser = users.find(user =>
            user.email === email && user.password === password
        );

        if (!matchedUser) {

            showFormMessage(
                "loginMessage",
                "Invalid email or password. Please register first or check your details.",
                "text-danger"
            );

            return;
        }

        // Save login session
        const loggedInUser = {
            id: matchedUser.id,
            name: matchedUser.name,
            email: matchedUser.email
        };

        localStorage.setItem(
            "decorDreamCurrentUser",
            JSON.stringify(loggedInUser)
        );

        showFormMessage(
            "loginMessage",
            "Login successful! Redirecting to Home...",
            "text-success"
        );

        // Redirect to home page
        setTimeout(() => {
            window.location.href = "index.html";
        }, 1000);

    });

}


/* ==========================================
   7. UPDATE NAVBAR AND LOGOUT
========================================== */

function updateUserNavbar() {

    const currentUser = getCurrentUser();

    if (!currentUser) return;

    const loginLinks = document.querySelectorAll(
        'nav a[href="login.html"]'
    );

    loginLinks.forEach(loginLink => {

        loginLink.textContent = "Hi, " + currentUser.name.split(" ")[0];
        loginLink.href = "login.html";
        loginLink.title = "Your account";

        const navItem = loginLink.closest(".nav-item");

        if (!navItem) return;

        // Avoid duplicate logout buttons
        if (navItem.parentElement.querySelector(".logout-item")) return;

        const logoutItem = document.createElement("li");

        logoutItem.className = "nav-item logout-item";

        const logoutButton = document.createElement("button");

        logoutButton.type = "button";
        logoutButton.className = "nav-link btn border-0";
        logoutButton.textContent = "Logout";

        logoutButton.addEventListener("click", function () {

            const confirmLogout = confirm("Are you sure you want to logout?");

            if (confirmLogout) {
                localStorage.removeItem("decorDreamCurrentUser");
                window.location.href = "index.html";
            }

        });

        logoutItem.appendChild(logoutButton);

        navItem.after(logoutItem);

    });

}

updateUserNavbar();



/* ==========================================
   8. CONTACT FORM VALIDATION
========================================== */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Get input values
        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const subject = document.getElementById("contactSubject").value.trim();
        const message = document.getElementById("contactMessageInput").value.trim();

        const successCard = document.getElementById("contactSuccess");

        let isValid = true;

        // Hide previous success message
        successCard.classList.add("d-none");

        // Name validation
        if (!/^[A-Za-z ]{3,}$/.test(name)) {

            showError("contactName", "Enter a valid name with at least 3 letters.");

            document.getElementById("contactName").classList.add("input-error");
            isValid = false;

        } else {

            clearError("contactName");
            document.getElementById("contactName").classList.remove("input-error");
        }

        // Email validation
        if (!isValidEmail(email)) {

            showError("contactEmail", "Please enter a valid email address.");

            document.getElementById("contactEmail").classList.add("input-error");
            isValid = false;

        } else {

            clearError("contactEmail");
            document.getElementById("contactEmail").classList.remove("input-error");
        }

        // Subject validation
        if (subject.length < 3) {

            showError("contactSubject", "Subject must contain at least 3 characters.");

            document.getElementById("contactSubject").classList.add("input-error");
            isValid = false;

        } else {

            clearError("contactSubject");
            document.getElementById("contactSubject").classList.remove("input-error");
        }

        // Message validation
        if (message.length < 10) {

            showError("contactMessageInput", "Message must contain at least 10 characters.");

            document.getElementById("contactMessageInput").classList.add("input-error");
            isValid = false;

        } else {

            clearError("contactMessageInput");
            document.getElementById("contactMessageInput").classList.remove("input-error");
        }

        // Stop if validation fails
        if (!isValid) {
            return;
        }

        // Generate reference number
        const reference = "DD" + Date.now().toString().slice(-8);

        document.getElementById("referenceNumber").textContent = reference;

        // Reset form
        contactForm.reset();

        // Remove validation borders
        contactForm.querySelectorAll(".form-control").forEach(input => {
            input.classList.remove("input-error");
        });

        // Display success card
        successCard.classList.remove("d-none");

        // Scroll to success card
        successCard.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

}

/* ==========================================
   9. NEWSLETTER VALIDATION
========================================== */

const newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const emailInput = newsletterForm.querySelector('input[type="email"]');

        if (!emailInput) return;

        const email = emailInput.value.trim();

        if (isValidEmail(email)) {
            alert("Thank you for subscribing to DecorDream!");
            newsletterForm.reset();
        } else {
            alert("Please enter a valid email address.");
        }

    });

}


/* ==========================================
   10. DESIGN CATEGORY FILTER
========================================== */

const filterButtons = document.querySelectorAll(".filter-btn");
const designItems = document.querySelectorAll(".design-item");

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        const category = this.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        designItems.forEach(item => {

            if (
                category === "all" ||
                item.dataset.category === category
            ) {
                item.style.display = "";
            } else {
                item.style.display = "none";
            }

        });

    });

});
