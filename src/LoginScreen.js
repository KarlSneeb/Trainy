import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "./firebase";
import { useNavigate } from "react-router-dom";

const LoginScreen = () => {
  const navigate = useNavigate();

  const handleLogin = async (email, password) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const uid = userCredential.user.uid;

      const userDocRef = doc(db, "users", uid);
      const userDoc = await getDoc(userDocRef);

      if (userDoc.exists()) {
        const data = userDoc.data();
        if (
          data.field && data.location && data.availability &&
          data.shiftHours && data.paid !== undefined && data.companySize
        ) {
          // All survey fields are filled
          navigate("/main");
        } else {
          // Incomplete survey
          navigate("/choose");
        }
      } else {
        // New user, send to survey
        navigate("/choose");
      }
    } catch (error) {
      console.error("Login error:", error);
    }
  };

  // Your UI here
};

export default LoginScreen;
