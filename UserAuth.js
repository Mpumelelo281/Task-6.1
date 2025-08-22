
export default class UserAuth {
  constructor() {
    this.users = JSON.parse(localStorage.getItem("users")) || [];
    this.currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;
  }

  signup(username, email, password) {
    if (this.users.find(u => u.username === username)) {
      return { success: false, message: "Username already exists." };
    }

    const newUser = {
      username,
      email,
      password,
      createdAt: new Date().toLocaleString(),
      loggedIn: false
    };

    this.users.push(newUser);
    localStorage.setItem("users", JSON.stringify(this.users));
    return { success: true, message: "Signup successful. Please log in." };
  }

  login(username, password) {
    const user = this.users.find(u => u.username === username && u.password === password);
    if (!user) {
      return { success: false, message: "Invalid username or password." };
    }
    user.loggedIn = true;
    this.currentUser = user;
    localStorage.setItem("users", JSON.stringify(this.users));
    localStorage.setItem("currentUser", JSON.stringify(user));
    return { success: true };
  }

  logout() {
    if (this.currentUser) {
      const user = this.users.find(u => u.username === this.currentUser.username);
      if (user) user.loggedIn = false;
      this.currentUser = null;
      localStorage.setItem("users", JSON.stringify(this.users));
      localStorage.removeItem("currentUser");
    }
  }

  isLoggedIn() {
    return this.currentUser !== null;
  }

  getProfile() {
    return this.currentUser;
  }
}



