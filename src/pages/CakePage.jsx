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
  const [blowProgress, setBlowProgress] = useState(0);

  const streamRef = useRef(null);
  const audioCtxRef = useRef(null);
  const rafRef = useRef(null);
  const blowScoreRef = useRef(0);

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
      audioCtxRef.current.close().catch(() => {});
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
      }, 2100);
      return true;
    });
  }, [onNext, stopMic]);

  const blowAll = useCallback(() => {
    setCandles([false, false, false, false, false]);
    setBlowProgress(100);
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
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        },
      });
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
      analyser.smoothingTimeConstant = 0.45;
      source.connect(analyser);

      const freqData = new Uint8Array(analyser.frequencyBinCount);
      const timeData = new Uint8Array(analyser.fftSize);

      setMicActive(true);
      blowScoreRef.current = 0;
      let frameCount = 0;
      let baselineSum = 0;
      let baseline = 14;

      const detect = () => {
        analyser.getByteFrequencyData(freqData);
        analyser.getByteTimeDomainData(timeData);

        let lowSum = 0;
        const lowBins = Math.min(20, freqData.length);
        for (let i = 0; i < lowBins; i++) {
          lowSum += freqData[i];
        }
        const lowAvg = lowSum / lowBins;

        let rmsSum = 0;
        for (let i = 0; i < timeData.length; i++) {
          const v = (timeData[i] - 128) / 128;
          rmsSum += v * v;
        }
        const rms = Math.sqrt(rmsSum / timeData.length) * 140;
        const energy = Math.max(lowAvg, rms);

        frameCount += 1;
        if (frameCount <= 12) {
          baselineSum += energy;
          baseline = Math.max(10, baselineSum / frameCount);
        }

        const threshold = Math.max(24, baseline * 1.85);
        const normalized = Math.min(1, Math.max(0, (energy - baseline * 0.8) / 55));
        setBlowLevel(normalized);

        if (frameCount > 12 && energy > threshold) {
          blowScoreRef.current = Math.min(100, blowScoreRef.current + 14);
        } else {
          blowScoreRef.current = Math.max(0, blowScoreRef.current - 3);
        }

        setBlowProgress(Math.round(blowScoreRef.current));

        if (blowScoreRef.current >= 100) {
          blowAll();
          return;
        }

        rafRef.current = requestAnimationFrame(detect);
      };

      detect();
    } catch {
      setMicError(
        'Mic permission blocked — tap each candle directly to blow it out! 🕯️'
      );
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
              ? 'Blow steadily into your mic! 💨🕯️'
              : `Tap the mic button & blow to extinguish all ${litCount} candles`}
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
                        scale: [1, 1.16 - blowLevel * 0.3, 0.94, 1.1, 1],
                        rotate: [
                          -3 - blowLevel * 22,
                          4 + blowLevel * 18,
                          -2 - blowLevel * 16,
                          0,
                        ],
                        skewX: blowLevel * 24,
                        opacity: 1,
                      }}
                      exit={{ scale: 0, y: -14, opacity: 0 }}
                      transition={{
                        duration: micActive ? 0.25 : 1.1,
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
                style={{ width: `${Math.max(blowProgress, Math.round(blowLevel * 45))}%` }}
              />
            </div>
            <span className="blow-meter-label">
              {blowProgress > 20
                ? `Keep blowing! ${blowProgress}% 💨`
                : 'Mic active — blow towards your phone mic 🌬️'}
            </span>
          </div>
        )}

        {micError && <p className="cake-mic-err">{micError}</p>}

        {!micActive && !celebrating && (
          <motion.button
            type="button"
            className="btn-splash"
            onClick={startMicBlow}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
          >
            🎙️ Blow Out Candles 💨
          </motion.button>
        )}
      </motion.div>
    </div>
  );
}
