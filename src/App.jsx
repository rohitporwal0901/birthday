import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getBirthdayConfig, saveRsvp } from './services/firebase';
import LockPage from './pages/LockPage';
import SplashPage from './pages/SplashPage';
import EnvelopePage from './pages/EnvelopePage';
import WishJarPage from './pages/WishJarPage';
import MessagePage from './pages/MessagePage';
import MemoriesPage from './pages/MemoriesPage';
import YesNoPage from './pages/YesNoPage';
import SpinWheelPage from './pages/SpinWheelPage';
import CakePage from './pages/CakePage';
import RsvpPage from './pages/RsvpPage';
import SuccessPage from './pages/SuccessPage';

const PAGES = [
  'lock',
  'splash',
  'envelope',
  'wishjar',
  'message',
  'memories',
  'yesno',
  'spinwheel',
  'cake',
  'rsvp',
  'success',
];

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    x: direction > 0 ? '-100%' : '100%',
    opacity: 0,
  }),
};

const slideTransition = {
  duration: 0.5,
  ease: [0.4, 0, 0.2, 1],
};

export default function App() {
  const [stepIndex, setStepIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [config, setConfig] = useState(null);
  const [rsvpData, setRsvpData] = useState(null);

  useEffect(() => {
    getBirthdayConfig()
      .then(setConfig)
      .catch(() =>
        setConfig({
          birthdayPersonName: 'Deeksha Kataria',
          splashMessage: 'You make every moment feel like magic ✨',
        })
      );
  }, []);

  const goNext = () => {
    setDirection(1);
    setStepIndex((prev) => Math.min(prev + 1, PAGES.length - 1));
  };

  const handleRsvpSubmit = async (data) => {
    await saveRsvp(data);
    setRsvpData(data);
    goNext();
  };

  if (config === null) {
    return (
      <div
        style={{
          width: '100vw',
          height: '100vh',
          background: '#0d0614',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          style={{ fontSize: '3rem' }}
        >
          ✨
        </motion.div>
      </div>
    );
  }

  const birthdayName = config?.birthdayPersonName || 'Deeksha Kataria';
  const senderDob = (config?.senderDob || '10-11').slice(-5);
  const recipientDob = (config?.recipientDob || '12-27').slice(-5);
  const currentPage = PAGES[stepIndex];

  return (
    <div
      style={{
        width: '100vw',
        height: '100dvh',
        overflow: 'hidden',
        position: 'relative',
        background: '#080408',
      }}
    >
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={currentPage}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={slideTransition}
          style={{ position: 'absolute', inset: 0 }}
        >
          {currentPage === 'lock' && (
            <LockPage
              senderDob={senderDob}
              recipientDob={recipientDob}
              onUnlock={goNext}
            />
          )}
          {currentPage === 'splash' && (
            <SplashPage name={birthdayName} onNext={goNext} />
          )}
          {currentPage === 'envelope' && <EnvelopePage onNext={goNext} />}
          {currentPage === 'wishjar' && <WishJarPage onNext={goNext} />}
          {currentPage === 'message' && (
            <MessagePage name={birthdayName} onNext={goNext} />
          )}
          {currentPage === 'memories' && <MemoriesPage onNext={goNext} />}
          {currentPage === 'yesno' && (
            <YesNoPage name={birthdayName} onYes={goNext} />
          )}
          {currentPage === 'spinwheel' && (
            <SpinWheelPage name={birthdayName} onNext={goNext} />
          )}
          {currentPage === 'cake' && (
            <CakePage name={birthdayName} onNext={goNext} />
          )}
          {currentPage === 'rsvp' && <RsvpPage onSubmit={handleRsvpSubmit} />}
          {currentPage === 'success' && (
            <SuccessPage
              name={birthdayName}
              selectedActivity={rsvpData?.selectedActivity}
              selectedTimeSlot={rsvpData?.selectedTimeSlot}
              specialNote={rsvpData?.specialNote}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {currentPage !== 'lock' && currentPage !== 'success' && (
        <div className="progress-dots-pill">
          {
            PAGES.slice(1, -1).map((_, idx) => (
              <div
                key={idx}
                className={`progress-dot-item ${idx === stepIndex - 1 ? 'active' : ''}`}
              />
            ))
          }
        </div>
      )}
    </div>
  );
}
