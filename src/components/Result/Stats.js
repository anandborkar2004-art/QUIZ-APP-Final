import React, { useEffect, useRef, useCallback } from 'react';
import PropTypes from 'prop-types';
import { Segment, Header, Button } from 'semantic-ui-react';
import { db } from '../../firebase/firebaseConfig';
import { collection, query, where, getDocs, setDoc, doc, arrayUnion, updateDoc } from 'firebase/firestore';
import { calculateScore, calculateGrade, timeConverter } from '../../utils';
import { auth } from '../../firebase/firebaseConfig';
import { signOut } from 'firebase/auth';

const Stats = ({
  totalQuestions,
  correctAnswers,
  timeTaken,
  replayQuiz,
  resetQuiz,
  name,
  rollNumber,
}) => {
  const score = calculateScore(totalQuestions, correctAnswers);
  const { grade, remarks } = calculateGrade(score);
  const { hours, minutes, seconds } = timeConverter(timeTaken);

  const hasStoredData = useRef(false);

  const saveScoreToDB = useCallback(async () => {
    if (hasStoredData.current) return;
    hasStoredData.current = true;

    try {
      const scoresRef = collection(db, 'Trail_data');

      // Step 1: Check if an entry with the same name already exists
      const q = query(scoresRef, where('name', '==', name));
      const querySnapshot = await getDocs(q);

      const attemptData = {
        totalQuestions,
        correctAnswers,
        score,
        grade,
        remarks,
        timeTaken,
        timestamp: new Date(),
      };

      if (!querySnapshot.empty) {
        // Step 2: If found, update the existing entry with the latest data
        const existingDoc = querySnapshot.docs[0]; // Get the first matching entry
        const docRef = doc(db, 'Trail_data', existingDoc.id);

        await updateDoc(docRef, {
          attempts: arrayUnion(attemptData),
          rollNumber,
        });

        console.log(`✅ Updated existing score for ${name} with new attempt`);
      } else {
        // Step 3: If no entry is found, create a new one
        const newDocRef = doc(scoresRef); // Create a new document reference
        await setDoc(newDocRef, {
          name,
          rollNumber,
          attempts: [attemptData],
        });

        console.log(`✅ New score saved for ${name} with first attempt`);
      }
    } catch (error) {
      console.error('❌ Error saving/updating score:', error);
    }
  }, [name, totalQuestions, correctAnswers, timeTaken, rollNumber, score, grade, remarks]);

  useEffect(() => {
    saveScoreToDB();
  }, [saveScoreToDB]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      resetQuiz();
      console.log('User logged out successfully.');
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };


  return (
    <Segment>
      <Header as="h1" textAlign="center" block>
        {remarks}
      </Header>
      <Header as="h2" textAlign="center" block>
        Grade: {grade}
      </Header>
      <Header as="h3" textAlign="center" block>
        Name: {name}
      </Header>
      <Header as="h3" textAlign="center" block>
        Total Questions: {totalQuestions}
      </Header>
      <Header as="h3" textAlign="center" block>
        Correct Answers: {correctAnswers}
      </Header>
      <Header as="h3" textAlign="center" block>
        Your Score: {score}%
      </Header>
      <Header as="h3" textAlign="center" block>
        Passing Score: 60%
      </Header>
      <Header as="h3" textAlign="center" block>
        Time Taken: {`${Number(hours)}h ${Number(minutes)}m ${Number(seconds)}s`}
      </Header>
      <div style={{ marginTop: 35 }}>
        <Button
          color="teal"
          content="Back to Home"
          onClick={resetQuiz}
          size="big"
          icon="home"
          labelPosition="left"
          style={{ marginBottom: 8 }}
        />
        <Button
            color="red" // Changed to red
            content="Logout" // Changed content
            onClick={handleLogout} // Called handleLogout
            size="big"
            icon="sign-out" // Changed icon
            labelPosition="left"
            style={{ marginBottom: 8 }}
          />
      </div>
    </Segment>
  );
};

Stats.propTypes = {
  totalQuestions: PropTypes.number.isRequired,
  correctAnswers: PropTypes.number.isRequired,
  timeTaken: PropTypes.number.isRequired,
  replayQuiz: PropTypes.func.isRequired,
  resetQuiz: PropTypes.func.isRequired,
  name: PropTypes.string.isRequired,
  rollNumber: PropTypes.string.isRequired,
};

export default Stats;
