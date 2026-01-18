'use client';
import { checkpoints, preCheckpointMessages, motivationalMessages } from '../data/gamification';

export function ProgressBar({ currentQuestion, totalQuestions }) {
  const progress = (currentQuestion / totalQuestions) * 100;
  const currentCheckpoint = checkpoints.find(c => currentQuestion >= c.question);
  const nextCheckpoint = checkpoints.find(c => c.question > currentQuestion);
  const questionsToNext = nextCheckpoint ? nextCheckpoint.question - currentQuestion : 0;

  return (
    <div style={{ marginBottom: '24px' }}>
      <div style={{ position: 'relative', height: '12px', background: '#1a1a1a', borderRadius: '6px', overflow: 'visible', marginBottom: '16px' }}>
        <div style={{
          position: 'absolute', left: 0, top: 0, height: '100%',
          width: `${progress}%`,
          background: currentQuestion <= 11 ? '#22c55e' : currentQuestion <= 19 ? '#eab308' : '#ef4444',
          borderRadius: '6px', transition: 'width 0.3s ease'
        }} />
        <div style={{ position: 'absolute', left: '44%', top: 0, bottom: 0, width: '2px', background: '#333' }} />
        <div style={{ position: 'absolute', left: '76%', top: 0, bottom: 0, width: '2px', background: '#333' }} />
        {checkpoints.map((cp) => {
          const isReached = currentQuestion >= cp.question;
          return (
            <div key={cp.question} style={{
              position: 'absolute', left: `${(cp.question / totalQuestions) * 100}%`, top: '50%',
              transform: 'translate(-50%, -50%)', width: '28px', height: '28px', borderRadius: '50%',
              background: isReached ? '#fff' : '#333',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '14px', border: `2px solid ${isReached ? '#22c55e' : '#555'}`, zIndex: 10
            }}>
              {isReached ? cp.icon : '🔒'}
            </div>
          );
        })}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px', color: '#888', flexWrap: 'wrap', gap: '8px' }}>
        <div><span style={{ color: '#fff', fontWeight: 600 }}>{Math.round(progress)}%</span> пройдено</div>
        <div>Вопрос {currentQuestion} из {totalQuestions}</div>
        {nextCheckpoint && <div>До «{nextCheckpoint.title}»: <span style={{ color: '#fff', fontWeight: 600 }}>{questionsToNext}</span></div>}
      </div>
      {currentCheckpoint && (
        <div style={{ marginTop: '12px', padding: '8px 16px', background: 'rgba(34, 197, 94, 0.1)', borderRadius: '8px', display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
          <span>{currentCheckpoint.icon}</span>
          <span style={{ color: '#22c55e' }}>{currentCheckpoint.title}</span>
        </div>
      )}
    </div>
  );
}

export function MotivationalMessage({ questionNumber }) {
  const message = preCheckpointMessages[questionNumber] || motivationalMessages[questionNumber];
  if (!message) return null;
  const isPreCheckpoint = !!preCheckpointMessages[questionNumber];
  return (
    <div style={{
      padding: '16px 20px',
      background: isPreCheckpoint ? 'rgba(234, 179, 8, 0.1)' : 'rgba(66, 153, 225, 0.1)',
      border: `1px solid ${isPreCheckpoint ? 'rgba(234, 179, 8, 0.3)' : 'rgba(66, 153, 225, 0.3)'}`,
      borderRadius: '12px', marginBottom: '24px', fontSize: '14px', lineHeight: 1.6,
      color: isPreCheckpoint ? '#eab308' : '#4299e1'
    }}>
      {isPreCheckpoint ? '🎯 ' : '💪 '}{message}
    </div>
  );
}

export function CheckpointAchieved({ checkpoint, onContinue }) {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '80px', marginBottom: '24px' }}>{checkpoint.icon}</div>
        <h2 style={{ fontSize: '28px', fontWeight: 800, marginBottom: '12px', color: '#fff' }}>Рубеж достигнут!</h2>
        <p style={{ fontSize: '20px', color: '#22c55e', marginBottom: '32px' }}>{checkpoint.title}</p>
        <button onClick={onContinue} style={{ padding: '16px 48px', fontSize: '16px', fontWeight: 600, background: '#22c55e', color: '#fff', border: 'none', borderRadius: '12px', cursor: 'pointer' }}>
          Продолжить →
        </button>
      </div>
    </div>
  );
}
