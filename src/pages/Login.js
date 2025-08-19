import React, { useState, useEffect } from "react";
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig"; // Import the initialized app

const provider = new GoogleAuthProvider();

const Login = ({ onSignupClick, onLoginSuccess }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setIsLoading(false); // Stop loading once the auth state is checked.
    });

    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Login Successful!");
      onLoginSuccess();
    } catch (error) {
      setError(error.message);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, provider);
      alert("Login Successful!");
      onLoginSuccess();
    } catch (error) {
      setError(error.message);
    }
  };

  if(isLoading){
    return <div>Loading...</div>
  }
  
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
          Welcome to LogIn Page!
        </p>
      </div>
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        width: "100vw"
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "20px",
          border: "2px solid #1c6be7",
          borderRadius: "5px",
          boxShadow: "2.5px 2px 5px #47c860",
          backgroundColor: "#f8f8f8"
        }}
      >
        <h2>LogIn</h2>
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
        <button
          onClick={handleLogin}
          style={{
            padding: "8px 16px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "3px",
            cursor: "pointer",
            width: "100%"
          }}
        >
          Login
        </button>
        <button
          onClick={handleGoogleLogin}
          style={{
            marginTop: "10px",
            padding: "8px 16px",
            backgroundColor: "#db4437",
            color: "white",
            border: "none",
            borderRadius: "3px",
            cursor: "pointer",
            width: "100%"
          }}
        >
          Login with Google
        </button>
        <p>
          Don't have an account?{' '}
          <button
            style={{
              backgroundColor: 'transparent',
              border: 'none',
              color: '#007bff',
              cursor: 'pointer',
              padding: 0,
              textDecoration: 'underline',
            }}
            onClick={onSignupClick}
          >
            Signup
          </button>
        </p>
      </div>
    </div>
    </div>
  );
};

export default Login;

