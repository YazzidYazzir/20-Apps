import React, { useState } from "react";
import "./Voting.css";

export default function VotingSystem() {
  const [candidates, setCandidates] = useState([
    { id: 1, name: "Candidate A", party: "Unity Party", votes: 0 },
    { id: 2, name: "Candidate B", party: "Justice Party", votes: 0 },
    { id: 3, name: "Candidate C", party: "Progress Party", votes: 0 },
  ]);

  const [history, setHistory] = useState([]);

  function vote(id) {
    const updated = candidates.map((c) =>
      c.id === id ? { ...c, votes: c.votes + 1 } : c
    );

    const votedCandidate = candidates.find((c) => c.id === id);

    setCandidates(updated);

    setHistory([
      {
        name: votedCandidate.name,
        time: new Date().toLocaleString(),
      },
      ...history,
    ]);
  }

  const totalVotes = candidates.reduce((sum, c) => sum + c.votes, 0);

  return (
    <div className="voting-container">
      <h2 className="voting-title">🗳️ Presidential Election Voting System</h2>

    
      <div className="candidate-list">
        {candidates.map((c) => (
          <div key={c.id} className="candidate-card">
            <div className="candidate-info">
              <div className="candidate-name">{c.name}</div>
              <div className="candidate-party">{c.party}</div>
            </div>
            <div className="candidate-votes">{c.votes}</div>
            <button className="vote-btn" onClick={() => vote(c.id)}>Vote</button>
          </div>
        ))}
      </div>

     
      <div className="total-votes">
        <h3>Total Votes Cast</h3>
        <div className="value">{totalVotes}</div>
      </div>

   
      {history.length > 0 && (
        <div className="history-section">
          <h3>🕒 Vote History</h3>
          <table className="history-table">
            <thead>
              <tr>
                <th>Candidate</th>
                <th>Date & Time</th>
              </tr>
            </thead>
            <tbody>
              {history.map((h, i) => (
                <tr key={i}>
                  <td>{h.name}</td>
                  <td>{h.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
