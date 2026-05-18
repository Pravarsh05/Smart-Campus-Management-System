import axios from "axios";
import { jwtDecode } from "jwt-decode";

const API_URL = "http://localhost:8080/api/auth/";

class AuthService {
  async login(username, password) {
    const response = await axios.post(API_URL + "signin", {
      username,
      password,
    });
    if (response.data.accessToken) {
      localStorage.setItem("user", JSON.stringify(response.data));
    }
    return response.data;
  }

  async register(username, name, email, password, role) {
    const response = await axios.post(API_URL + "signup", {
      username,
      name,
      email,
      password,
      role: [role]
    });
    return response.data;
  }

  logout() {
    localStorage.removeItem("user");
  }

  getCurrentUser() {
    const userStr = localStorage.getItem("user");
    if (userStr) {
      const user = JSON.parse(userStr);
      if (user && user.accessToken) {
         try {
           const decoded = jwtDecode(user.accessToken);
           // Check if token is expired
           if (decoded.exp * 1000 < Date.now()) {
             this.logout();
             return null;
           }
           return user;
         } catch(e) {
           return null;
         }
      }
    }
    return null;
  }
}

export default new AuthService();
