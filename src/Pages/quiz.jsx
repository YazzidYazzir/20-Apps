import React, { useState } from "react";
import "./Quiz.css";

function Quiz() {
  const questions = [
    {
      question: "What is a computer?",
      options: [
        "A type of animal",
        "An electronic device",
        "A food item",
        "A game"
      ],
      correct: "An electronic device"
    },
    {
      question: "What does CPU stand for?",
      options: [
        "Central Processing Unit",
        "Computer Personal Unit",
        "Central Power Unit",
        "Control Processing User"
      ],
      correct: "Central Processing Unit"
    },
     {
      question: "What is your name",
      options: [
        "My name is Ali",
        "My name is Ido now",
        "My name is Yazzid",
        "I'm not human"
      ],
      correct: "My name is Yazzid"
     
     }
  ];

  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);

  function handleAnswer(option) {
    if (option === questions[current].correct) {
      setScore(score + 1);
    }

    setTimeout(() => {
      setCurrent(current + 1);
    }, 500);
  }

  return (
    <div className="quiz-container">
      {current < questions.length ? (
        <>
          <h2 className="quiz-title">Quiz</h2>
          <p className="quiz-progress">Question {current + 1} of {questions.length}</p>
          <h3 className="quiz-question">{questions[current].question}</h3>

          <div className="quiz-options">
            {questions[current].options.map((opt, i) => (
              <button
                key={i}
                className="quiz-option"
                onClick={() => handleAnswer(opt)}
              >
                {opt}
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="quiz-result">
          <h2>Quiz Finished!</h2>
          <div className="quiz-score">{score} / {questions.length}</div>
          <p className="quiz-score-text">Great job!</p>
        </div>
      )}
    </div>
  );
}

export default Quiz;