import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ParticleCanvas from '../components/ParticleCanvas';

const MONTHS = [
  { value: '01', label: 'January', short: 'JAN' },
  { value: '02', label: 'February', short: 'FEB' },
  { value: '03', label: 'March', short: 'MAR' },
  { value: '04', label: 'April', short: 'APR' },
  { value: '05', label: 'May', short: 'MAY' },
  { value: '06', label: 'June', short: 'JUN' },
  { value: '07', label: 'July', short: 'JUL' },
  { value: '08', label: 'August', short: 'AUG' },
  { value: '09', label: 'September', short: 'SEP' },
  { value: '10', label: 'October', short: 'OCT' },
  { value: '11', label: 'November', short: 'NOV' },
  { value: '12', label: 'December', short: 'DEC' },
];

const DAYS = Array.from({ length: 31 }, (_, i) =>
  String(i + 1).padStart(2, '0')
);

export default function LockPage({
  senderDob = '10-11',
  recipientDob = '12-27',
  onUnlock,
}) {
  const [dayIdx, setDayIdx] = useState(0);
  const [monthIdx, setMonthIdx] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [shakeKey, setShakeKey] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');
  const [unlocked, setUnlocked] = useState(false);

  const day = DAYS[dayIdx];
  const monthObj = MONTHS[monthIdx];
  const isRescueMode = attempts >= 3;
  const remaining = Math.max(0, 3 - attempts);

  const stepDay = (delta) => {
    if (unlocked) return;
    setDayIdx((prev) => (prev + delta + DAYS.length) % DAYS.length);
  };

  const stepMonth = (delta) => {
    if (unlocked) return;
    setMonthIdx((prev) => (prev + delta + MONTHS.length) % MONTHS.length);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (unlocked) return;

    const entered = `${monthObj.value}-${day}`;
    const targetSender = senderDob.slice(-5);
    const targetRecipient = recipientDob.slice(-5);

    if (!isRescueMode) {
      if (entered === targetSender) {
        setErrorMsg('');
        setUnlocked(true);
        setTimeout(() => onUnlock(), 1150);
        return;
      }

      const nextAttempts = attempts + 1;
      setAttempts(nextAttempts);
      setShakeKey((k) => k + 1);

      if (nextAttempts < 3) {
        const left = 3 - nextAttempts;
        setErrorMsg(
          left === 2
            ? 'Oops, wrong date! 🥺 2 chances left'
            : 'Still wrong! 👀 Last chance before Plan B'
        );
      } else {
        setErrorMsg('');
      }
      return;
    }

    if (entered === targetRecipient) {
      setErrorMsg('');
      setUnlocked(true);
      setTimeout(() => onUnlock(), 1150);
    } else {
      setShakeKey((k) => k + 1);
      setErrorMsg('Hmm, enter YOUR real birthday gorgeous! 🎂💖');
    }
  };

  return (
    <div className="page theme-romantic-dark lock-page">
      <ParticleCanvas mode={unlocked ? 'confetti' : 'petals'} active={true} />
      <div className="splash-aura splash-aura-1" />
      <div className="splash-aura splash-aura-2" />

      <motion.div
        key={shakeKey}
        className="lock-glass-card"
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={
          shakeKey > 0 && !unlocked
            ? { x: [0, -10, 10, -8, 8, -4, 4, 0], opacity: 1, y: 0, scale: 1 }
            : { opacity: 1, y: 0, scale: 1 }
        }
        transition={{ duration: shakeKey > 0 ? 0.45 : 0.55 }}
      >
        <div className="lock-orb-wrap">
          <div className={`lock-halo-ring ${unlocked ? 'unlocked' : ''}`} />
          <motion.div
            className={`lock-icon-orb ${unlocked ? 'unlocked' : ''}`}
            animate={
              unlocked
                ? { scale: [1, 1.22, 1], rotate: [0, 10, -10, 0] }
                : { y: [0, -4, 0] }
            }
            transition={{
              duration: unlocked ? 0.6 : 3,
              repeat: unlocked ? 0 : Infinity,
              ease: 'easeInOut',
            }}
          >
            {unlocked ? '🔓' : isRescueMode ? '🎂' : '🔐'}
          </motion.div>
        </div>

        <div className="splash-tag">
          <span className="splash-tag-dot" />
          {unlocked
            ? 'Surprise Unlocked ✨'
            : isRescueMode
              ? 'Plan B Unlocked 🤭'
              : 'Secret Birthday Vault 💖'}
        </div>

        <h1 className="lock-title">
          {unlocked ? (
            'Welcome, Beautiful! ✨'
          ) : isRescueMode ? (
            'Forgot mine? No worries! 😅'
          ) : (
            <>
              Unlock Your <span className="splash-name-gradient">Surprise</span>
            </>
          )}
        </h1>

        <p className="lock-subtitle">
          {unlocked
            ? 'Opening your birthday magic...'
            : isRescueMode
              ? 'Enter YOUR birth date & month to open your birthday surprise 🎂💖'
              : 'Who is giving you this surprise? Pick their birth date & month ✨'}
        </p>

        {!isRescueMode && !unlocked && (
          <div className="lock-chances-row">
            {[0, 1, 2].map((idx) => (
              <span
                key={idx}
                className={`lock-chance-pill ${idx < remaining ? 'active' : 'used'}`}
              />
            ))}
            <span className="lock-chances-text">
              {remaining} {remaining === 1 ? 'chance' : 'chances'} left
            </span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="lock-form">
          <div className="jewel-picker-row">
            <div className="jewel-card">
              <span className="jewel-label">Date</span>
              <button
                type="button"
                className="jewel-step-btn"
                onClick={() => stepDay(1)}
                disabled={unlocked}
                aria-label="Next day"
              >
                ▲
              </button>

              <div className="jewel-value-box">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={day}
                    className="jewel-value-num"
                    initial={{ y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -12, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                  >
                    {day}
                  </motion.span>
                </AnimatePresence>
                <select
                  aria-label="Select Day"
                  className="jewel-native-select"
                  value={day}
                  onChange={(e) => setDayIdx(DAYS.indexOf(e.target.value))}
                  disabled={unlocked}
                >
                  {DAYS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                className="jewel-step-btn"
                onClick={() => stepDay(-1)}
                disabled={unlocked}
                aria-label="Previous day"
              >
                ▼
              </button>
            </div>

            <div className="jewel-card jewel-card-month">
              <span className="jewel-label">Month</span>
              <button
                type="button"
                className="jewel-step-btn"
                onClick={() => stepMonth(1)}
                disabled={unlocked}
                aria-label="Next month"
              >
                ▲
              </button>

              <div className="jewel-value-box">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={monthObj.value}
                    className="jewel-month-wrap"
                    initial={{ y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -12, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                  >
                    <span className="jewel-value-short">{monthObj.short}</span>
                    <span className="jewel-value-full">{monthObj.label}</span>
                  </motion.div>
                </AnimatePresence>
                <select
                  aria-label="Select Month"
                  className="jewel-native-select"
                  value={monthObj.value}
                  onChange={(e) =>
                    setMonthIdx(
                      MONTHS.findIndex((m) => m.value === e.target.value)
                    )
                  }
                  disabled={unlocked}
                >
                  {MONTHS.map((m) => (
                    <option key={m.value} value={m.value}>
                      {m.label}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                className="jewel-step-btn"
                onClick={() => stepMonth(-1)}
                disabled={unlocked}
                aria-label="Previous month"
              >
                ▼
              </button>
            </div>
          </div>

          <div className="lock-date-preview">
            ✨ {day} {monthObj.label} ✨
          </div>

          <AnimatePresence mode="wait">
            {errorMsg && (
              <motion.p
                key={errorMsg}
                className="lock-error-msg"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                {errorMsg}
              </motion.p>
            )}
          </AnimatePresence>

          <motion.button
            type="submit"
            className="btn-splash btn-shimmer"
            disabled={unlocked}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
          >
            {unlocked
              ? 'Unlocked! Entering... 💖'
              : isRescueMode
                ? 'Unlock with My Birthday 🎂 →'
                : 'Unlock Surprise 🔓 →'}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
