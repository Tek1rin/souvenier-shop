import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { questions } from "../data/questions";
import { categoriesMap } from "../data/categoriesMap";

import "./GiftAssistant.css";

export default function GiftAssistant({ onClose }) {
  const navigate = useNavigate();

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [scores, setScores] = useState({});

  const [messages, setMessages] = useState([
    {
      sender: "assistant",
      text: questions[0].text,
    },
  ]);

  const [isFinished, setIsFinished] = useState(false);

  const [winnerCategory, setWinnerCategory] = useState(null);

  const handleAnswer = (answer) => {
    const updatedScores = {
      ...scores,
    };

    Object.entries(answer.scores).forEach(([categoryId, points]) => {
      updatedScores[categoryId] = (updatedScores[categoryId] || 0) + points;
    });

    setScores(updatedScores);

    const updatedMessages = [
      ...messages,

      {
        sender: "user",
        text: answer.text,
      },
    ];

    const nextQuestion = currentQuestion + 1;

    if (nextQuestion < questions.length) {
      updatedMessages.push({
        sender: "assistant",
        text: questions[nextQuestion].text,
      });

      setMessages(updatedMessages);

      setCurrentQuestion(nextQuestion);
    } else {
      const winner = Object.entries(updatedScores).sort(
        (a, b) => b[1] - a[1],
      )[0][0];

      updatedMessages.push({
        sender: "assistant",
        text: "🎁 Я знайшов найкращу категорію подарунків!",
      });

      setMessages(updatedMessages);

      setWinnerCategory(winner);

      setIsFinished(true);
    }
  };

  return (
    <div className="gift-assistant">
      <div className="assistant-header">
        <h2>🎁 Помічник вибору подарунка</h2>

        {onClose && (
          <button className="assistant-close" onClick={onClose}>
            ✖
          </button>
        )}
      </div>

      <div className="assistant-chat">
        {messages.map((message, index) => (
          <div key={index} className={`message ${message.sender}`}>
            {message.sender === "assistant" ? "🤖 " : "🙂 "}

            {message.text}
          </div>
        ))}
      </div>
      {!isFinished && (
        <div className="answers">
          {questions[currentQuestion].answers.map((answer, index) => (
            <button key={index} onClick={() => handleAnswer(answer)}>
              {answer.text}
            </button>
          ))}
        </div>
      )}
      {isFinished && (
        <div className="assistant-result">
          <h3>🎁 Ми рекомендуємо:</h3>

          <p>{categoriesMap[winnerCategory]}</p>

          <button
            onClick={() => {
              onClose?.();

              navigate(`/catalog?category=${winnerCategory}`);
            }}
          >
            Переглянути товари
          </button>
        </div>
      )}
    </div>
  );
}
