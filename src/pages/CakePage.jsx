import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ParticleCanvas from '../components/ParticleCanvas';

const INITIAL_CANDLES = [true, true, true, true, true];

export default function CakePage({ name, onNext }) {
  const [candles, setCandles] = useState(INITIAL_CANDLES);
  const [celebrating, setCelebrating] = useState(false);
  const [micActive, setMicActive] = useState(false);
  const [micError, setMicError] = useState('');
  const [blowLevel, setBlowLevel] = useState(0);

  const streamRef = useRef(null);
  const audioCtxRef = useRef(null);
  const rafRef = useRef(null);
  const blowFramesRef = useRef(0);

  const firstName = name?.split(' ')[0] || 'Rohit';
  const litCount = candles.filter(Boolean).length;

  const stopMic = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => { });
      audioCtxRef.current = null;
    }
    setMicActive(false);
    setBlowLevel(0);
  }, []);

  useEffect(() => {
    return () => stopMic();
  }, [stopMic]);

  const triggerCelebration = useCallback(() => {
    setCelebrating((prev) => {
      if (prev) return prev;
      stopMic();
      setTimeout(() => {
        onNext();
      }, 1900);
      return true;
    });
  }, [onNext, stopMic]);

  const blowAll = useCallback(() => {
    setCandles([false, false, false, false, false]);
    triggerCelebration();
  }, [triggerCelebration]);

  const blowCandle = (idx) => {
    if (!candles[idx] || celebrating) return;
    const next = candles.map((lit, i) => (i === idx ? false : lit));
    setCandles(next);
    if (next.every((lit) => !lit)) {
      triggerCelebration();
    }
  };

  const startMicBlow = async () => {
    if (micActive || celebrating) return;
    setMicError('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      audioCtxRef.current = ctx;

      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      setMicActive(true);
      blowFramesRef.current = 0;

      const detect = () => {
        analyser.getByteFrequencyData(dataArray);
        // Focus on low-mid frequencies where breath/blow wind energy sits
        let sum = 0;
        const binCount = Math.min(24, dataArray.length);
        for (let i = 0; i < binCount; i++) {
          sum += dataArray[i];
        }
        const avg = sum / binCount;
        const normalized = Math.min(1, avg / 95);
        setBlowLevel(normalized);

        if (avg > 58) {
          blowFramesRef.current += 1;
          if (blowFramesRef.current >= 7) {
            blowAll();
            return;
          }
        } else {
          blowFramesRef.current = Math.max(0, blowFramesRef.current - 1);
        }

        rafRef.current = requestAnimationFrame(detect);
      };

      detect();
    } catch {
      setMicError('Mic access denied — tap candles or use the button below! 🕯️');
    }
  };

  return (
    <div className="page theme-romantic-dark cake-page">
      <ParticleCanvas
        mode={celebrating ? 'confetti' : 'petals'}
        active={true}
      />

      <div className="splash-aura splash-aura-1" />
      <div className="splash-aura splash-aura-2" />

      <motion.div
        className="cake-glass-card"
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55 }}
      >
        <div className="splash-tag">
          <span className="splash-tag-dot" />
          Birthday Wish Ritual 🕯️
        </div>

        <h2 className="cake-title">
          Make a Wish,{' '}
          <span className="splash-name-gradient">{firstName}</span>!
        </h2>
        <p className="cake-subtitle">
          {celebrating
            ? 'All wishes locked in! Happy Birthday 💖✨'
            : micActive
              ? 'Blow into your mic now! 💨🕯️'
              : `Blow into mic or tap each candle (${litCount} left)`}
        </p>

        <div className="cake-stage">
          <div className="candles-row">
            {candles.map((isLit, idx) => (
              <button
                key={idx}
                type="button"
                className="candle-btn"
                onClick={() => blowCandle(idx)}
                aria-label={`Blow out candle ${idx + 1}`}
              >
                <AnimatePresence>
                  {isLit ? (
                    <motion.span
                      key="flame"
                      className="candle-flame"
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{
                        scale: [1, 1.16 - blowLevel * 0.25, 0.96, 1.1, 1],
                        rotate: [
                          -3 - blowLevel * 18,
                          4 + blowLevel * 16,
                          -2 - blowLevel * 14,
                          0,
                        ],
                        skewX: blowLevel * 18,
                        opacity: 1,
                      }}
                      exit={{ scale: 0, y: -14, opacity: 0 }}
                      transition={{
                        duration: micActive ? 0.28 : 1.1,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />
                  ) : (
                    <motion.span
                      key="smoke"
                      className="candle-smoke"
                      initial={{ opacity: 0.85, y: 0, scale: 0.7 }}
                      animate={{ opacity: 0, y: -26, scale: 1.5 }}
                      transition={{ duration: 0.95 }}
                    >
                      💨
                    </motion.span>
                  )}
                </AnimatePresence>
                <div className="candle-stick" />
              </button>
            ))}
          </div>

          <div className="cake-body">
            <div className="cake-icing" />
            <div className="cake-layer cake-layer-top" />
            <div className="cake-layer cake-layer-bottom" />
            <div className="cake-plate" />
          </div>
        </div>

        {micActive && !celebrating && (
          <div className="blow-meter-wrap">
            <div className="blow-meter-track">
              <div
                className="blow-meter-fill"
                style={{ width: `${Math.round(blowLevel * 100)}%` }}
              />
            </div>
            <span className="blow-meter-label">Listening for your blow... 💨</span>
          </div>
        )}

        {micError && <p className="cake-mic-err">{micError}</p>}

        <div className="cake-actions">
          {!micActive && !celebrating && (
            <motion.button
              type="button"
              className="btn-mic-blow"
              onClick={startMicBlow}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
            >
              🎙️ Blow Candles with Mic
            </motion.button>
          )}

          <motion.button
            type="button"
            className="btn-splash"
            onClick={blowAll}
            disabled={celebrating}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
          >
            {celebrating ? 'Celebrating 🎉✨' : 'Blow Out All Candles 💨'}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
