import catSvg from '../assets/images/cat.svg';
import '../styles/animations.css';

const NOTES = ['♪', '♫', '♬', '🎵', '🎶'];

const notePositions = [
  { left: '10%', delay: '0s',    duration: '1.2s' },
  { left: '75%', delay: '0.3s',  duration: '1.5s' },
  { left: '20%', delay: '0.6s',  duration: '1.1s' },
  { left: '85%', delay: '0.9s',  duration: '1.8s' },
  { left: '50%', delay: '1.2s',  duration: '1.3s' },
];

const sparklePositions = [
  { top: '10%', left: '5%',  delay: '0s',   size: 18 },
  { top: '15%', left: '88%', delay: '0.5s', size: 22 },
  { top: '5%',  left: '50%', delay: '1s',   size: 16 },
  { top: '25%', left: '15%', delay: '0.3s', size: 14 },
  { top: '20%', left: '78%', delay: '0.8s', size: 20 },
];

export default function DancingCat({ isDancing }) {
  return (
    <div className="cat-stage">
      {/* 배경 파동 */}
      {isDancing && (
        <div className="ripple-container">
          <div className="ripple" style={{ animationDelay: '0s' }} />
          <div className="ripple" style={{ animationDelay: '0.5s' }} />
          <div className="ripple" style={{ animationDelay: '1s' }} />
        </div>
      )}

      {/* 음표 */}
      {isDancing && notePositions.map((pos, i) => (
        <span
          key={i}
          className="note"
          style={{
            left: pos.left,
            animationDelay: pos.delay,
            animationDuration: pos.duration,
            fontSize: '1.4rem',
          }}
        >
          {NOTES[i % NOTES.length]}
        </span>
      ))}

      {/* 스파클 */}
      {isDancing && sparklePositions.map((pos, i) => (
        <span
          key={i}
          className="sparkle-item"
          style={{
            top: pos.top,
            left: pos.left,
            animationDelay: pos.delay,
            fontSize: `${pos.size}px`,
          }}
        >
          ✨
        </span>
      ))}

      {/* 고양이 */}
      <div className={isDancing ? 'dancing' : 'idle'}>
        <img
          src={catSvg}
          alt="춤추는 고양이"
          className="cat-image"
          draggable={false}
        />
      </div>

      {/* 그림자 */}
      <div className={`shadow ${isDancing ? '' : 'shadow-idle'}`} />
    </div>
  );
}
