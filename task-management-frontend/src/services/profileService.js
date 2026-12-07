
import api from "./api";

export const getMyProfile = () => {
  return api.get("/users/me");
};

export const updateMyProfile = (profileData) => {
  return api.put("/users/me", profileData);
};

export const changeMyPassword = (passwordData) => {
  return api.patch("/users/me/password", passwordData);
};
