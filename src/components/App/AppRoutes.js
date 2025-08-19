import React from "react";
import { Routes, Route, Navigate } from "react-router-dom"; // Remove BrowserRouter and useNavigate
import { useAuth } from "../../context/AuthContext";
import Login from "../../pages/Login";
import Signup from "../../pages/Signup";
import Dashboard from "../../pages/Dashboard";
import Layout from "../Layout";
import Loader from "../Loader";
import Main from "../Main";
import Quiz from "../Quiz";
import Result from "../Result";
import UserInfoForm from "../UserInfoForm";

const ProtectedRoute = ({ children }) => {
  const { user, loading: authLoading } = useAuth();
  if (authLoading) {
    return <Loader title={"Checking authentication..."} message={"Please wait..."} />;
  }
  return user ? <React.Fragment>{children}</React.Fragment> : <Navigate to="/login" />; // Remove BrowserRouter
};

const AppRoutes = (props) => {
  const {
    loading,
    loadingMessage,
    isQuizStarted,
    isQuizCompleted,
    data,
    countdownTime,
    resultData,
    startQuiz,
    endQuiz,
    replayQuiz,
    resetQuiz,
    userInfo,
    handleUserInfoSubmit,
    handleLoginSuccess,
    handleSignupClick,
    handleLoginClick
  } = props;

  return (
      <Routes> {/* Use Routes directly */}
        {/* Public Routes */}
        <Route path="/login" element={<Login onSignupClick={handleSignupClick} onLoginSuccess={handleLoginSuccess} />} />
        <Route path="/signup" element={<Signup onLoginClick={handleLoginClick} />} />

        {/* Protected Routes */}
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <Layout>
                {/* Show UserInfoForm if userInfo is null */}
                {!userInfo ? (
                  <UserInfoForm onSubmit={handleUserInfoSubmit} />
                ) : (
                  <>
                    {/* Only show quiz components if userInfo is filled */}
                    {loading && <Loader {...loadingMessage} />}
                    {!loading && !isQuizStarted && !isQuizCompleted && <Main startQuiz={startQuiz} />}
                    {!loading && isQuizStarted && <Quiz data={data} countdownTime={countdownTime} endQuiz={endQuiz} />}
                    {!loading && isQuizCompleted && <Result {...resultData} replayQuiz={replayQuiz} resetQuiz={resetQuiz} />}
                  </>
                )}
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      </Routes>
  );
};

export default AppRoutes;
