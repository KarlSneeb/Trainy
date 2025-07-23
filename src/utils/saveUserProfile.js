// src/utils/saveUserProfile.js
import { doc, setDoc } from "firebase/firestore";
import { db } from "../firebase";

export const saveUserProfile = async (uid, profileData) => {
  try {
    await setDoc(doc(db, "users", uid), profileData);
    console.log("✅ Profile saved!");
  } catch (error) {
    console.error("❌ Error saving profile:", error);
  }
};
