import React, { useState } from "react";
import "./SecondStep.css";

const SecondStep = ({ onBack, onNext }) => {
  const [otp, setOtp] = useState("");
  const [authenticator, setAuthenticator] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const userId = "12857"; // Example ID

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setShowPopup(true);
      setTimeout(() => {
        setShowPopup(false);
        onNext(userId); // Pass userId to Dashboard
      }, 2000);
    }, 2000);
  };

  return (
    <div className="second-wrapper">
      <div className="second-container">
        <div className="step-header">
          {/* <span className="badge">Step 2</span> */}
          <h2>Welcome <span className="highlight">{userId}</span></h2>
        </div>

        <form onSubmit={handleLogin} className="second-form">
          <div className="input-row">
            <input
              type="text"
              placeholder="OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Auth"
              value={authenticator}
              onChange={(e) => setAuthenticator(e.target.value)}
              required
            />
          </div>
          <div className="button-group">
            <button type="button" className="back-btn" onClick={onBack}>
              ⬅ Back
            </button>
            <button type="submit" disabled={loading} className="login-btn">
              {loading ? <span className="loader"></span> : "Next"}
            </button>
          </div>
        </form>
      </div>

      {showPopup && (
        <div className="popup">
          <p>✅ Successfully Verified!</p>
        </div>
      )}
    </div>
  );
};

export default SecondStep;
