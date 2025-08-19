/*import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "semantic-ui-react";

const Dashboard = () => {
  const navigate = useNavigate();

  const handleContinueToQuiz = () => {
    navigate("/main"); // Navigate to the Main quiz page
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Welcome to Dashboard</h1>
      <p>Ready to start the quiz?</p>
      <Button primary onClick={handleContinueToQuiz}>
        Continue to Quiz
      </Button>
    </div>
  );
};

export default Dashboard;
*/

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "semantic-ui-react";
import { getAuth, onAuthStateChanged } from "firebase/auth";

const Dashboard = () => {
  const navigate = useNavigate();
  const [userEmail, setUserEmail] = useState(null);
  const auth = getAuth();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        // User is signed in, see docs for a list of available properties
        // https://firebase.google.com/docs/reference/js/auth.user
        setUserEmail(user.email);
      } else {
        // User is signed out
        setUserEmail(null); // Clear the email if the user signs out
        navigate("/login"); // Redirect to login if not logged in
      }
    });
    return () => unsubscribe(); // Cleanup subscription on unmount
  }, [auth, navigate]);

  const handleContinueToQuiz = () => {
    navigate("/main"); // Navigate to the Main quiz page
  };

  return (
    <div style={{ display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh", // Make the container take up the full viewport height
      textAlign: "center", // Center text horizontally within items 
      }}>
      {userEmail ? (
        <>
          <h1>Welcome {userEmail}    to   </h1>
          <h1>Quiz</h1>
          <p>Ready to start the quiz?</p>
          <Button primary onClick={handleContinueToQuiz}>
            Continue to Quiz
          </Button>
        </>
      ) : (
        <p>Loading...</p> // Display a loading message while checking auth
      )}
    </div>
  );
};

export default Dashboard;
