import { saveUserProfile } from "./utils/saveUserProfile";
import { auth } from "./firebase";
import React, { useState } from "react";

const UserProfileForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    school: "",
    gradYear: "",
    skills: "",
  });

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = auth.currentUser;
    if (!user) return alert("You must be signed in.");

    const profileData = {
      ...formData,
      skills: formData.skills.split(",").map(s => s.trim()),
    };

    await saveUserProfile(user.uid, profileData);
    alert("Profile saved!");
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 max-w-md mx-auto bg-white shadow-md rounded-xl space-y-4">
      <h2 className="text-xl font-semibold text-center">Create Your Profile</h2>

      <input name="name" placeholder="Name" onChange={handleChange} className="w-full border p-2 rounded" />
      <input name="school" placeholder="School" onChange={handleChange} className="w-full border p-2 rounded" />
      <input name="gradYear" placeholder="Graduation Year" onChange={handleChange} className="w-full border p-2 rounded" />
      <input name="skills" placeholder="Skills (comma separated)" onChange={handleChange} className="w-full border p-2 rounded" />

      <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">Save Profile</button>
    </form>
  );
};

export default UserProfileForm;
