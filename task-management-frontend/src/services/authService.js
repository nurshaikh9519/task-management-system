
import api from "./api";

export const loginUser = (loginData) => {
  return api.post("/users/login", loginData);
};

export const registerUser = (registrationData) => {
  return api.post("/users/register", registrationData);
};
