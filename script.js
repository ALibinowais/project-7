document.addEventListener("DOMContentLoaded", () => {

    /*NAVBAR TOGGLE (MOBILE) */
    const navToggle = document.getElementById("navToggle");
    const navLinks = document.getElementById("navLinks");

    if (navToggle && navLinks) {
        navToggle.addEventListener("click", () => {
            navLinks.classList.toggle("active");
        });

        // Link click par mobile menu close
        document.querySelectorAll(".nav-links a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
            });
        });
    }

    /*AUTH MODAL (LOGIN / SIGNUP) */
    const modal = document.getElementById("authModal");
    const closeBtn = document.querySelector(".close-btn");
    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");

    // Open modal
    window.openAuthModal = function (type) {
        modal.style.display = "flex";

        if (type === "login") {
            loginForm.style.display = "block";
            signupForm.style.display = "none";
        } else {
            signupForm.style.display = "block";
            loginForm.style.display = "none";
        }
    };

    // Switch forms
    window.showForm = function (formId) {
        loginForm.style.display = "none";
        signupForm.style.display = "none";
        document.getElementById(formId).style.display = "block";
    };

    // Close modal button
    if (closeBtn) {
        closeBtn.addEventListener("click", () => {
            modal.style.display = "none";
        });
    }

    // Close modal on outside click
    window.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    });

    /* SEARCH BAR (BASIC)*/
    window.search = function () {
        event.preventDefault();
        const input = document.querySelector(".search-bar input");
        if (input.value.trim() === "") {
            alert("Please enter something to search");
        } else {
            alert("Searching for: " + input.value);
        }
    };

});