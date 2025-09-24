import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginScreen from "./LoginScreen";
import RegisterScreen from "./RegisterScreen";
import MainPage from "./MainPage";
import UserProfileForm from "./UserProfileForm";
import SurveyChoiceScreen from "./SurveyChoiceScreen";
import SurveyForm from "./SurveyForm";
import "./styles.css";
import SearchAll from "./SearchAll";
import BulkAddFromCSV from "./BulkAddFromCSV";

<Routes>
  {/* your existing routes */}
  <Route path="/uploadcsv" element={<BulkAddFromCSV />} />
</Routes>
function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<LoginScreen />} />
          <Route path="/register" element={<RegisterScreen />} />
          <Route path="/main" element={<MainPage />} />
          <Route path="/profile" element={<UserProfileForm />} />
          <Route path="/choose" element={<SurveyChoiceScreen />} />
          <Route path="/survey" element={<SurveyForm />} />
          <Route path="/searchall" element={<SearchAll />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
