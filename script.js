// Select elements from the DOM for manipulation
const formOpenBtn = document.querySelector("#form-open"), // Button to open the login/signup form
  home = document.querySelector(".home"),                // Main section that contains the forms
  formContainer = document.querySelector(".form_container"), // Container holding login and signup forms
  formCloseBtn = document.querySelector(".form_close"), // Icon/button to close the forms
  signupBtn = document.querySelector("#signup"),        // Link inside login form to switch to signup
  loginBtn = document.querySelector("#login"),          // Link inside signup form to switch back to login
  pwShowHide = document.querySelectorAll(".pw_hide");   // Eye icons for toggling password visibility

// Open the login/signup overlay when "Login" button in header is clicked
formOpenBtn.addEventListener("click", () => home.classList.add("show"));

// Close the overlay when the close icon (X) is clicked
formCloseBtn.addEventListener("click", () => home.classList.remove("show"));

// Toggle password visibility for each eye icon
pwShowHide.forEach((icon) => {
  icon.addEventListener("click", () => {
    let getPwInput = icon.parentElement.querySelector("input"); // Get the associated password input
    if (getPwInput.type === "password") {
      // Change type to text to show password
      getPwInput.type = "text";
      icon.classList.replace("uil-eye-slash", "uil-eye"); // Update icon to "eye open"
    } else {
      // Change type back to password to hide it
      getPwInput.type = "password";
      icon.classList.replace("uil-eye", "uil-eye-slash"); // Update icon to "eye closed"
    }
  });
});

// Switch from login form to signup form when signup link is clicked
signupBtn.addEventListener("click", (e) => {
  e.preventDefault(); // Prevent default anchor behavior
  formContainer.classList.add("active"); // Add active class to show signup form
});

// Switch from signup form back to login form when login link is clicked
loginBtn.addEventListener("click", (e) => {
  e.preventDefault(); // Prevent default anchor behavior
  formContainer.classList.remove("active"); // Remove active class to show login form
});
