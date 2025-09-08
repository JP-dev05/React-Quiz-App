import { useCallback, useState } from "react";
import completeQuizImg from "../assets/quiz-complete.png";
import QUESTIONS from "../questions";
import Question from "./Question";

export default function Quiz() {
  const [answers, setAnswers] = useState([]);

  const activeQuestionIndex = answers.length;

  const quizIsComplete = activeQuestionIndex === QUESTIONS.length;

  const handleAnswer = useCallback(function handleAnswer(selectAnswer) {
    setAnswers((prevAnswers) => {
      return [...prevAnswers, selectAnswer];
    });
  }, []);

  const handleSkipAnswer = useCallback(
    () => handleAnswer(null),
    [handleAnswer]
  );

  if (quizIsComplete) {
    return (
      <div id="summary">
        <img src={completeQuizImg} alt="Trophy Logo " />
        <h2>Quiz is complete!</h2>
      </div>
    );
  }

  return (
    <>
      <div id="quiz">
        <div id="question">
          <Question
            key={activeQuestionIndex}
            index={activeQuestionIndex}
            onSkipAnswer={handleSkipAnswer}
            onSelectAnswer={handleAnswer}
          />
        </div>
      </div>
    </>
  );
}
