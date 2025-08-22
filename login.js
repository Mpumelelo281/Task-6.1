import UserAuth from "./UserAuth.js";

const auth = new UserAuth();
const form = document.getElementById("loginForm");
const alertBox = document.getElementById("alert");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  const result = auth.login(username, password);
  if (result.success) {
    window.location.href = "profile.html";
  } else {
    alertBox.innerHTML =
      '<div class="alert alert-danger">' + result.message + "</div>";
  }
});
