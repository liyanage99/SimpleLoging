import React, { useState } from "react";
import Login from "./Login";
import SecondStep from "./SecondStep";
import Dashboard from "./Dashboard";
import "./App.css";

function App() {
  const [step, setStep] = useState(1);
  const [userId, setUserId] = useState("");

  return (
    <div className="app">
      {step === 1 && <Login onLoginSuccess={() => setStep(2)} />}
      {step === 2 && (
        <SecondStep
          onBack={() => setStep(1)}
          onNext={(id) => {
            setUserId(id);
            setStep(3);
          }}
        />
      )}
      {step === 3 && <Dashboard userId={userId} />}
    </div>
  );
}

export default App;
