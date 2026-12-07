import { initializeApp } from 'firebase/app';
import {
  getFirestore,
  doc,
  getDoc,
  collection,
  addDoc,
  serverTimestamp,
} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyCVJ3nCtsH35ymAxK_pGpU23Nkdhamcvgc',
  authDomain: 'birthday-5b362.firebaseapp.com',
  projectId: 'birthday-5b362',
  storageBucket: 'birthday-5b362.firebasestorage.app',
  messagingSenderId: '511429797304',
  appId: '1:511429797304:web:0a0db1ce1c4f9391961b4d',
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export function getDefaultConfig() {
  return {
    birthdayPersonName: 'Deeksha Kataria',
    splashMessage: 'Here’s to good vibes, great laughs & an amazing year ahead ✨',
    senderDob: '10-11',
    recipientDob: '12-27',
  };
}

export async function getBirthdayConfig() {
  try {
    const snap = await getDoc(doc(db, 'birthday_config', 'main'));
    return snap.exists() ? snap.data() : getDefaultConfig();
  } catch (err) {
    console.error('Firebase config error:', err);
    return getDefaultConfig();
  }
}

export async function saveRsvp({
  selectedActivity,
  selectedTimeSlot,
  specialNote,
}) {
  try {
    const ref = await addDoc(collection(db, 'rsvp_responses'), {
      selectedActivity: selectedActivity || '',
      selectedTimeSlot: selectedTimeSlot || '',
      specialNote: specialNote || '',
      submittedAt: serverTimestamp(),
    });
    console.log('RSVP saved:', ref.id);
    return ref.id;
  } catch (err) {
    console.error('RSVP save error:', err);
    throw err;
  }
}

export async function saveWish(wish) {
  try {
    const ref = await addDoc(collection(db, 'wishes'), {
      wish,
      submittedAt: serverTimestamp(),
    });
    console.log('Wish saved:', ref.id);
    return ref.id;
  } catch (err) {
    console.error('Wish save error:', err);
    throw err;
  }
}
