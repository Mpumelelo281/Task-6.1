import UserAuth from "./UserAuth.js";

const auth = new UserAuth();

if (!auth.isLoggedIn()) {
  window.location.href = "index.html";
}

const profileInfo = document.getElementById("profileInfo");
const user = auth.getProfile();

profileInfo.innerHTML =
  "<p><strong>Username:</strong> " +
  user.username +
  "</p>" +
  "<p><strong>Email:</strong> " +
  user.email +
  "</p>" +
  "<p><strong>Account Created:</strong> " +
  user.createdAt +
  "</p>" +
  "<p><strong>Logged In:</strong> " +
  user.loggedIn +
  "</p>";

document.getElementById("logoutBtn").addEventListener("click", () => {
  auth.logout();
  window.location.href = "index.html";
});
