
import { useEffect, useState } from "react";

import {
  getMyProfile,
  updateMyProfile,
  changeMyPassword
} from "../services/profileService";

function Profile() {

  const [profile, setProfile] = useState({
    name: "",
    email: ""
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: ""
  });

  const [loading, setLoading] = useState(true);
  const [profileMessage, setProfileMessage] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {

    try {

      const response = await getMyProfile();

      setProfile({
        name: response.data.name || "",
        email: response.data.email || ""
      });

    } catch (err) {

      setError(
        err.response?.data?.message || "Unable to load profile."
      );

    } finally {
      setLoading(false);
    }
  };

  const handleProfileChange = (event) => {

    const { name, value } = event.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handlePasswordChange = (event) => {

    const { name, value } = event.target;

    setPasswordData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleProfileSubmit = async (event) => {

    event.preventDefault();

    setProfileMessage("");
    setError("");

    try {

      const response = await updateMyProfile(profile);

      setProfile({
        name: response.data.name || profile.name,
        email: response.data.email || profile.email
      });

      // Update stored user information
      const storedUser = JSON.parse(
        localStorage.getItem("user") || "{}"
      );

      localStorage.setItem(
        "user",
        JSON.stringify({
          ...storedUser,
          name: profile.name,
          email: profile.email
        })
      );

      setProfileMessage("Profile updated successfully!");

    } catch (err) {

      setError(
        err.response?.data?.message || "Unable to update profile."
      );

    }
  };

  const handlePasswordSubmit = async (event) => {

    event.preventDefault();

    setPasswordMessage("");
    setError("");

    try {

      const response = await changeMyPassword(passwordData);

      setPasswordMessage(
        response.data.message || "Password changed successfully!"
      );

      setPasswordData({
        currentPassword: "",
        newPassword: ""
      });

    } catch (err) {

      setError(
        err.response?.data?.message || "Unable to change password."
      );

    }
  };

  if (loading) {
    return <p>Loading profile...</p>;
  }

  return (

    <div className="profile-container">

      <h1>My Profile</h1>

      {error && (
        <p className="error-message">{error}</p>
      )}

      {/* Profile information */}

      <section className="profile-card">

        <h2>Personal Information</h2>

        {profileMessage && (
          <p className="success-message">{profileMessage}</p>
        )}

        <form onSubmit={handleProfileSubmit}>

          <div className="form-group">
            <label>Full Name</label>

            <input
              type="text"
              name="name"
              value={profile.name}
              onChange={handleProfileChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>

            <input
              type="email"
              name="email"
              value={profile.email}
              onChange={handleProfileChange}
              required
            />
          </div>

          <button type="submit">
            Update Profile
          </button>

        </form>

      </section>

      {/* Change password */}

      <section className="profile-card">

        <h2>Change Password</h2>

        {passwordMessage && (
          <p className="success-message">{passwordMessage}</p>
        )}

        <form onSubmit={handlePasswordSubmit}>

          <div className="form-group">
            <label>Current Password</label>

            <input
              type="password"
              name="currentPassword"
              value={passwordData.currentPassword}
              onChange={handlePasswordChange}
              required
            />
          </div>

          <div className="form-group">
            <label>New Password</label>

            <input
              type="password"
              name="newPassword"
              value={passwordData.newPassword}
              onChange={handlePasswordChange}
              required
            />
          </div>

          <button type="submit">
            Change Password
          </button>

        </form>

      </section>

    </div>
  );
}

export default Profile;
