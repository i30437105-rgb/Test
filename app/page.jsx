'use client';
import { useState } from 'react';
import { allQuestions } from './data/questions';
import { checkpoints } from './data/gamification';
import { calculateResults } from './utils/calculations';
import { sendToTelegram } from './utils/telegram';
import { StartScreen } from './components/StartScreen';
import { DiagnosticQuestion, QualificationQuestion } from './components/QuestionScreen';
import { ContactScreen } from './components/ContactScreen';
import { ResultsScreen } from './components/ResultsScreen';
import { CheckpointAchieved } from './components/ProgressBar';

export default function MarketingAudit() {
  const [screen, setScreen] = useState('start');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState(null);
  const [showCheckpoint, setShowCheckpoint] = useState(null);

  const currentQuestion = allQuestions[currentQuestionIndex];
  const totalQuestions = allQuestions.length;

  const handleStart = () => {
    setScreen('testing');
    setCurrentQuestionIndex(0);
    setAnswers({});
  };

  const handleAnswer = (answer) => {
    const newAnswers = { ...answers, [currentQuestion.id]: answer };
    setAnswers(newAnswers);
    
    const nextIndex = currentQuestionIndex + 1;
    const currentQNum = currentQuestion.questionNumber;
    
    // Проверяем достижение чекпоинта (кроме первого)
    const reachedCheckpoint = checkpoints.find(c => c.question === currentQNum && currentQNum > 1);
    
    if (reachedCheckpoint) {
      setShowCheckpoint(reachedCheckpoint);
    } else if (nextIndex < totalQuestions) {
      setCurrentQuestionIndex(nextIndex);
    } else {
      setResults(calculateResults(newAnswers, allQuestions));
      setScreen('contact');
    }
  };

  const handleCheckpointContinue = () => {
    setShowCheckpoint(null);
    const nextIndex = currentQuestionIndex + 1;
    if (nextIndex < totalQuestions) {
      setCurrentQuestionIndex(nextIndex);
    } else {
      setResults(calculateResults(answers, allQuestions));
      setScreen('contact');
    }
  };

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleContactSubmit = async (contactData) => {
    await sendToTelegram(contactData, answers, results);
    setScreen('results');
  };

  const handleContactSkip = () => {
    setScreen('results');
  };

  const handleRestart = () => {
    setScreen('start');
    setCurrentQuestionIndex(0);
    setAnswers({});
    setResults(null);
    setShowCheckpoint(null);
  };

  return (
    <>
      {showCheckpoint && (
        <CheckpointAchieved checkpoint={showCheckpoint} onContinue={handleCheckpointContinue} />
      )}
      
      {screen === 'start' && <StartScreen onStart={handleStart} />}
      
      {screen === 'testing' && currentQuestion && (
        currentQuestion.isQualification ? (
          <QualificationQuestion
            question={currentQuestion}
            questionNumber={currentQuestion.questionNumber}
            totalQuestions={totalQuestions}
            onAnswer={handleAnswer}
            onBack={handleBack}
            canGoBack={currentQuestionIndex > 0}
          />
        ) : (
          <DiagnosticQuestion
            question={currentQuestion}
            questionNumber={currentQuestion.questionNumber}
            totalQuestions={totalQuestions}
            onAnswer={handleAnswer}
            onBack={handleBack}
            canGoBack={currentQuestionIndex > 0}
          />
        )
      )}

      {screen === 'contact' && results && (
        <ContactScreen onSubmit={handleContactSubmit} onSkip={handleContactSkip} />
      )}
      
      {screen === 'results' && results && (
        <ResultsScreen results={results} onRestart={handleRestart} />
      )}
    </>
  );
}
