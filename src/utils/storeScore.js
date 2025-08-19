// c:\Users\Ashmit\Downloads\quiz-app-node\quiz-app-master - semifinal\Frontend\src\utils\storeScore.js

import { db } from '../firebase/firebaseConfig'; // Assuming you have your Firebase config in firebaseConfig.js
import { doc, setDoc, collection } from 'firebase/firestore';

const storeScore = async (userId, quizId, score, totalQuestions, correctAnswers, grade, remarks) => {
  try {
    if (!userId || !quizId || score === undefined || score === null || totalQuestions === undefined || totalQuestions === null || correctAnswers === undefined || correctAnswers === null || !grade || !remarks) {
      console.error('Invalid input for storing score:', { userId, quizId, score, totalQuestions, correctAnswers, grade, remarks });
      return;
    }
    if(typeof userId !== 'string' || typeof quizId !== 'string' || typeof score !== 'number' || typeof totalQuestions !== 'number' || typeof correctAnswers !== 'number' || typeof grade !== 'string' || typeof remarks !== 'string'){
      console.error('Invalid type of input for storing score:', { userId, quizId, score, totalQuestions, correctAnswers, grade, remarks });
      return;
    }

    const scoresCollection = collection(db, 'scores');
    const scoreDocRef = doc(scoresCollection); // Generate a new document ID

    await setDoc(scoreDocRef, {
      userId: userId,
      quizId: quizId,
      score: score,
      totalQuestions: totalQuestions,
      correctAnswers: correctAnswers,
      grade: grade,
      remarks: remarks,
      timestamp: new Date(),
    });

    console.log('Score stored successfully in Firestore!');
  } catch (error) {
    console.error('Error storing score in Firestore:', error);
  }
};

export default storeScore;
