export default function AnimationControls({ isDancing, onToggle }) {
  return (
    <div className="controls">
      <button
        className={`dance-btn ${isDancing ? 'dancing' : ''}`}
        onClick={onToggle}
        aria-label={isDancing ? '춤 멈추기' : '춤 시작하기'}
        aria-pressed={isDancing}
      >
        <span className="btn-icon">{isDancing ? '⏸' : '▶'}</span>
        <span className="btn-text">{isDancing ? '멈추기' : '춤 시작!'}</span>
      </button>

      <p className="hint">
        {isDancing
          ? '고양이가 신나게 춤을 추고 있어요! 🐱'
          : '버튼을 눌러 고양이를 춤추게 해보세요! 🎵'}
      </p>
    </div>
  );
}
