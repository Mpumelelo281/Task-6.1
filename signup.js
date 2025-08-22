import UserAuth from "./UserAuth.js";

const auth = new UserAuth();
const form = document.getElementById("signupForm");
const alertBox = document.getElementById("alert");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  const result = auth.signup(username, email, password);

  if (result.success) {
    alertBox.innerHTML =
      '<div class="alert alert-success">' + result.message + "</div>";
    setTimeout(() => {
      window.location.href = "index.html";
    }, 1500);
  } else {
    alertBox.innerHTML =
      '<div class="alert alert-danger">' + result.message + "</div>";
  }
});
