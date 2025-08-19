import React, { useState } from "react";
import { shuffle } from "../../utils";
import AppRoutes from "./AppRoutes";
import { db } from '../../firebase/firebaseConfig';
import { collection, addDoc, doc, updateDoc, query, where, getDocs } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom'; // Import useNavigate

const QuizApp = () => {
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState(null);
  const [data, setData] = useState(null);
  const [countdownTime, setCountdownTime] = useState(null);
  const [isQuizStarted, setIsQuizStarted] = useState(false);
  const [isQuizCompleted, setIsQuizCompleted] = useState(false);
  const [resultData, setResultData] = useState(null);
  const [userInfo, setUserInfo] = useState(null);
  const navigate = useNavigate(); // Initialize useNavigate here

  const handleUserInfoSubmit = async (userData) => {
    setUserInfo(userData);

    try {
      const docRef = await addDoc(collection(db, 'users'), userData);
      console.log('Document written with ID: ', docRef.id);
    } catch (e) {
      console.error('Error adding document: ', e);
    }
  };

  const startQuiz = (data, countdownTime) => {
    setLoading(true);
    setLoadingMessage({ title: "Loading your quiz...", message: "It won't be long!" });
    setCountdownTime(countdownTime);

    setTimeout(() => {
      setData(data);
      setIsQuizStarted(true);
      setLoading(false);
    }, 1000);
  };

  const endQuiz = async (resultData) => {
    setLoading(true);
    setLoadingMessage({ title: "Fetching your results...", message: "Just a moment!" });
    const { correctAnswers, grade } = resultData;
    try {
      if (userInfo) {
        const usersCollection = collection(db, 'users');
        const userQuery = query(usersCollection, where('name', '==', userInfo.name));
        const querySnapshot = await getDocs(userQuery);

        if (!querySnapshot.empty) {
          const userDoc = querySnapshot.docs[0];
          const userDocRef = doc(db, 'users', userDoc.id);

          await updateDoc(userDocRef, {
            correctAnswers: correctAnswers,
            grade: grade
          });
        }
      }
    } catch (error) {
      console.error("Error updating user score:", error);
    } finally {
      setIsQuizStarted(false);
      setIsQuizCompleted(true);
       // Update the result data to include name and rollNumber
       setResultData({
        ...resultData,
        name: userInfo.name,
        rollNumber: userInfo.rollNumber,
      });
      setLoading(false);
    }
  };

  const replayQuiz = () => {
    setLoading(true);
    setLoadingMessage({ title: "Getting ready for round two.", message: "It won't take long!" });

    const shuffledData = shuffle(data);
    shuffledData.forEach((element) => {
      element.options = shuffle(element.options);
    });

    setData(shuffledData);

    setTimeout(() => {
      setIsQuizStarted(true);
      setIsQuizCompleted(false);
       // Keep userInfo when replaying
       setResultData(null);
      setLoading(false);
    }, 1000);
  };

  const resetQuiz = () => {
    setLoading(true);
    setLoadingMessage({ title: "Loading the home screen.", message: "Thank you for playing!" });

    setTimeout(() => {
      setData(null);
      setCountdownTime(null);
      setIsQuizStarted(false);
      setIsQuizCompleted(false);
      setResultData(null);
       // Clear userInfo when resetting
      setUserInfo(null);
      setLoading(false);
    }, 1000);
  };
  const handleLoginSuccess = (email) => {
    console.log('Logged in:', email);
    navigate('/dashboard');
  };

  const handleSignupClick = () => {
    navigate('/signup');
  };

  const handleLoginClick = () => {
    navigate('/login');
  };

  // Provide the quiz state and functions to the routing component
  const quizProps = {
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
  };

  return (
    <AppRoutes {...quizProps} />
  );
};

export default QuizApp;
