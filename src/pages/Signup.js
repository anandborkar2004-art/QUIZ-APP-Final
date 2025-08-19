import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig"; // Import the initialized auth instance

const Signup = ({ onLoginClick }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignup = async () => {
    setError(""); // Clear any previous errors

    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    if (password.length < 6) {
      setError("Password should be at least 6 characters long!");
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      //alert("Signup Successful!");
      <p>SuccessfulL SignUp</p>
      onLoginClick(); // Navigate to login page
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        width: "100vw",
        backgroundColor: "black",
        backgroundSize: "cover",
      }}
    >
      <div
        style={{
          marginBottom: "-200px", // Add some spacing below the message
          textAlign: "center",
          justifyContent: "center",
        }}
      >
        <p style={{ fontWeight: "bold", color: "white", fontSize: "2.5em" }}>
          Welcome to SignUp page!
        </p>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          width: "100vw",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "20px",
            border: "3px solid #1b987b",
            borderRadius: "5px",
            boxShadow: "3px 2px 5px #7909a5",
            backgroundColor: "#f8f8f8",
          }}
        >
          <h2>SignUp</h2>
          {error && <p style={{ color: "red" }}>{error}</p>}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              marginBottom: "10px",
              padding: "8px",
              border: "1px solid #ccc",
              borderRadius: "3px",
              width: "250px",
            }}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              marginBottom: "10px",
              padding: "8px",
              border: "1px solid #ccc",
              borderRadius: "3px",
              width: "250px",
            }}
          />
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            style={{
              marginBottom: "10px",
              padding: "8px",
              border: "1px solid #ccc",
              borderRadius: "3px",
              width: "250px",
            }}
          />
          <button
            onClick={handleSignup}
            style={{
              padding: "8px 16px",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "3px",
              cursor: "pointer",
              width: "100%",
            }}
          >
            Signup
          </button>
          <p>
            Already have an account?{' '}
            <button
              style={{
                backgroundColor: 'transparent',
                border: 'none',
                color: '#007bff',
                cursor: 'pointer',
                padding: 0,
                textDecoration: 'underline',
              }}
              onClick={onLoginClick}
            >
              Login
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
