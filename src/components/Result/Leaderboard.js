import React, { useEffect, useState } from "react";
import { db } from "../../firebase/firebaseConfig";
import { collection, getDocs } from "firebase/firestore";
import "./Leaderboard.css";

const Leaderboard = () => {
  const [leaderboardData, setLeaderboardData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const scoresRef = collection(db, "Trail_data");
        const querySnapshot = await getDocs(scoresRef);

        const studentData = {}; // Use an object to store latest attempts
        querySnapshot.forEach((doc) => {
          const data = doc.data();
          const { name, rollNumber, attempts } = data;

          if (attempts && attempts.length > 0) {
            // Find the latest attempt
            const latestAttempt = attempts.reduce((latest, current) => {
              return current.timestamp > latest.timestamp ? current : latest;
            }, attempts[0]); // Initialize with the first attempt

            // Store the latest attempt for each student
            if (!studentData[name]) {
              studentData[name] = {
                name,
                rollNumber,
                score: latestAttempt.score,
                timestamp: latestAttempt.timestamp,
              };
            } else if (latestAttempt.timestamp > studentData[name].timestamp) {
              studentData[name] = {
                name,
                rollNumber,
                score: latestAttempt.score,
                timestamp: latestAttempt.timestamp,
              };
            }
          }
        });

        // Convert the object to an array and sort
        const leaderboardArray = Object.values(studentData).sort(
          (a, b) => b.score - a.score
        );

        setLeaderboardData(leaderboardArray);
      } catch (err) {
        console.error("Error fetching leaderboard:", err);
        setError("Failed to load leaderboard.");
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, []);

  return (
    <div className="leaderboard-container">
      <h2 className="leaderboard-title">🏆 Leaderboard 🏆</h2>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && leaderboardData.length > 0 && (
        <table className="leaderboard-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Name</th>
              <th>Score (%)</th>
            </tr>
          </thead>
          <tbody>
            {leaderboardData.map((student, index) => (
              <tr key={index} className={`rank-${index + 1}`}>
                <td>
                  {index === 0
                    ? "🥇"
                    : index === 1
                    ? "🥈"
                    : index === 2
                    ? "🥉"
                    : `${index + 1}th`}
                </td>
                <td className="student-name">{student.name}</td>
                <td className="student-score">{student.score}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {!loading && !error && leaderboardData.length === 0 && (
        <p>No data available for the leaderboard yet.</p>
      )}
    </div>
  );
};

export default Leaderboard;
