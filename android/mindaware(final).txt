import React, { useState, useEffect, useRef } from 'react';
import EmergencyHelpScreen from './EmergencyHelpScreen';
import { MessageCircle, Wind, TrendingUp, Lightbulb, Play, X, Send, ArrowLeft, Music, Moon, Gamepad2, Pause, Maximize, ChevronRight, User, Flower2, Cloud, Leaf, Sparkles } from 'lucide-react';
import bubblePopSound from './bubble_pop.mp3';
import addictionVideo from './nuggets.mp4';
import drugEffectVideo from './drug_effect.mp4';
import lifeAfterDrugVideo from './life_after_drug.mp4';
import recoveryJourneyVideo from './recovery_journey.mp4';
import overdoseVideo from './overdose.mp4';
import vrImage from './vr.jpeg';
import WaterSortGame from './liquidsort.jsx';
import nightWithoutCravings from './night-without-cravings.mp3';
import quietHour from './quiet-hour.mp3';
import passingWave from './passing-wave.mp3';
import safePlace from './safe-place.mp3';
import strongerThanMoment from './stronger-than-moment.mp3';
import restWithoutResistance from './rest-without-resistance.mp3';
import meditationAudio2Min from './2min.mpeg';
import meditationAudio5Min from './5min.mpeg';
import meditationAudio10Min from './10min.mpeg';
import meditationAudio60Min from './60min.mp3';
import bodyScanAudio2Min from './2min Body Scan.mp3';
import bodyScanAudio5Min from './5min Body Scan.mp3';
import bodyScanAudio10Min from './10min Body Scan.mp3';
import bodyScanAudio60Min from './60min Body Scan.mp3';
import natureSoundAudio from './Nature Sound.mp3';
import boxBreathingVideo from './4-4-4-4.mp4';
import relaxingBreathVideo from './4-7-8.mp4';
import quickCalmVideo from './3-3-3-3.mp4';
import simpleBreathingVideo from './5-5.mp4';
import gentleBreathingVideo from './2-2-4.mp4';
import deepBreathingVideo from './6-2-6-2.mp4';
import natureAudio from './Nature.mp3';
import forestSoundAudio from './Forest.mp3';
import oceanSoundAudio from './ocean.mp3';
import mountainSoundAudio from './Mountain.mp3';
import fireplaceSoundAudio from './Fireplace.mp3';
import sootingMusicAudio from './Soothing music.mp3';
import natureImage from './nature.jpg';
import forestImage from './forest.jpg';
import oceanImage from './ocean.jpg';
import mountainImage from './mountain.jpg';
import fireplaceImage from './fireplace.jpg';
import soothingImage from './soothing.jpg';
import nightImage from './night.jpg';
import hourImage from './hour.jpg';
import restImage from './rest.jpg';
import safeImage from './safe.jpg';
import waveImage from './wave.jpg';
import strongerImage from './stronger.jpg';
import { auth, db } from './firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, onAuthStateChanged, signOut, updateProfile } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import ParentDashboard from './ParentDashboard';
import { ChatBotScreen } from './ChatBotScreen';
import { 
  sendNotification, 
  requestNotificationPermission, 
  sendPredefinedNotification,
  startNotificationScheduler
} from './notificationService';

const supportsWindowStorage = typeof window !== 'undefined' && window.storage && typeof window.storage.get === 'function';
const supportsLocalStorage = typeof window !== 'undefined' && window.localStorage;

const safeStorageGet = async (key) => {
  if (supportsWindowStorage) {
    try {
      return await window.storage.get(key);
    } catch (error) {
      console.warn(`window.storage.get failed for ${key}:`, error);
    }
  }

  if (supportsLocalStorage) {
    try {
      const value = window.localStorage.getItem(key);
      return value !== null ? { value } : null;
    } catch (error) {
      console.warn(`localStorage.getItem failed for ${key}:`, error);
    }
  }

  return null;
};

const safeStorageSet = async (key, value) => {
  if (supportsWindowStorage) {
    try {
      return await window.storage.set(key, value);
    } catch (error) {
      console.warn(`window.storage.set failed for ${key}:`, error);
    }
  }

  if (supportsLocalStorage) {
    try {
      window.localStorage.setItem(key, value);
      return true;
    } catch (error) {
      console.warn(`localStorage.setItem failed for ${key}:`, error);
    }
  }

  return null;
};

const safeStorageDelete = async (key) => {
  if (supportsWindowStorage) {
    try {
      return await window.storage.delete(key);
    } catch (error) {
      console.warn(`window.storage.delete failed for ${key}:`, error);
    }
  }

  if (supportsLocalStorage) {
    try {
      window.localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.warn(`localStorage.removeItem failed for ${key}:`, error);
    }
  }

  return null;
};

function VRExperienceScreen({ onBack, logActivity }) {
  const [particles] = useState(
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 4 + 3,
      delay: Math.random() * 2
    }))
  );

  const [selectedScenario, setSelectedScenario] = useState(null);
  const [showVideo, setShowVideo] = useState(false);
  const [selectedVideoData, setSelectedVideoData] = useState(null);

  const scenarios = [
    {
      title: 'Peer Pressure at Party',
      subtitle: 'See how addiction starts',
      description: 'Experience a realistic party scenario where peer pressure leads to the first use',
      duration: '8 min',
      icon: '👥',
      videoUrl: 'https://youtu.be/xAwnxMd6ztM?si=UQPao1zuYr6s6sas',
      videoTitle: 'Peer Pressure at Party'
    },
    {
      title: 'Drug Effect',
      subtitle: 'Experience the effect',
      description: "Experience the drug effect from the first person's view as a VR video. For better result use headset.",
      duration: '6 min',
      icon: '🧠',
      videoUrl: drugEffectVideo,
      videoTitle: 'Drug Effect'
    },
    {
      title: 'Physical Effects on Body',
      subtitle: 'What happens inside',
      description: 'See how drugs damage your heart, lungs, liver, and brain in real-time',
      duration: '10 min',
      icon: '💔',
      videoUrl: 'https://youtu.be/W11ergeD09o?si=rARymE5yKBPXdXYa',
      videoTitle: 'Physical Effects on Body'
    },
    {
      title: 'Types of drugs and their effects',
      subtitle: 'Learn about different drugs',
      description: 'Understand the types of drugs and their effects on the body and mind.',
      duration: '12 min',
      icon: '💊',
      videoUrl: 'https://youtu.be/VSjX4Qm-RYg?si=5Grv6pU5scL8w4Uu',
      videoTitle: 'Types of drugs and their effects'
    },
    {
      title: 'A quick way to overcome addiction',
      subtitle: 'Practical steps to recovery',
      description: 'Discover actionable steps and advice for overcoming addiction quickly.',
      duration: '8 min',
      icon: '⚡',
      videoUrl: 'https://youtu.be/gZOcLix4PGc?si=6w3ERPBgRf1IDuua',
      videoTitle: 'A quick way to overcome addiction'
    },
    {
      title: 'The journey from addiction to recovery',
      subtitle: 'Stories of hope',
      description: 'Follow the inspiring journey from addiction to recovery and hope.',
      duration: '10 min',
      icon: '🚀',
      videoUrl: 'https://youtu.be/avwelLFOUKk?si=uTdzK7jI2DGRd48C',
      videoTitle: 'The journey from addiction to recovery'
    },
    {
      title: 'Overdose Reality',
      subtitle: 'The ultimate danger',
      description: 'A powerful, sobering look at what happens during an overdose (educational)',
      duration: '7 min',
      icon: '🚨',
      videoUrl: overdoseVideo,
      videoTitle: 'Overdose Reality'
    },
    {
      title: 'Recovery Journey',
      subtitle: 'Hope & healing',
      description: 'Experience the challenging but rewarding path to recovery and sobriety',
      duration: '14 min',
      icon: '🌅',
      videoUrl: recoveryJourneyVideo,
      videoTitle: 'Recovery Journey'
    },
    {
      title: 'Life After Drugs',
      subtitle: 'The better future',
      description: 'See what life looks like drug-free: healthy, happy, and full of possibilities',
      duration: '10 min',
      icon: '✨',
      videoUrl: lifeAfterDrugVideo,
      videoTitle: 'Life After Drugs'
    }
  ];

  // Remove handleStartVR, move logic to scenario selection

  if (showVideo && selectedVideoData) {
    return (
      <VideoPlayerPage 
        onBack={() => {
          setShowVideo(false);
          setSelectedScenario(null);
        }}
        videoSource={selectedVideoData.url}
        videoTitle={selectedVideoData.title}
        videoDescription={selectedVideoData.description}
      />
    );
  }

  return (
    <div className="relative w-full min-h-screen overflow-auto bg-gradient-to-br from-blue-400 via-purple-400 to-purple-600">
      {/* Floating Particles Background */}
      {particles.map(particle => (
        <div
          key={particle.id}
          className="fixed rounded-full bg-white opacity-40 pointer-events-none"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animation: `float ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`
          }}
        />
      ))}

      <div className="relative z-10 pb-24">
        {/* Header */}
        <div className="pt-8 pb-6 px-6">
          <div className="flex items-center gap-4">
            <button 
              onClick={onBack}
              className="w-10 h-10 rounded-full bg-white bg-opacity-20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-opacity-30 transition-all">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-white">VR Experience</h1>
              <p className="text-white text-sm opacity-90">Step into reality</p>
            </div>
          </div>
        </div>

        {/* VR Headset Image */}
        <div className="mx-6 mb-6">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-white border-opacity-30 bg-gradient-to-br from-blue-900 via-purple-900 to-blue-800 p-8">
            {/* Digital Rain Effect */}
            <div className="absolute inset-0 opacity-20">
              {[...Array(20)].map((_, i) => (
                <div
                  key={i}
                  className="absolute text-cyan-400 text-xs font-mono"
                  style={{
                    left: `${i * 5}%`,
                    animation: `fall ${3 + Math.random() * 2}s linear infinite`,
                    animationDelay: `${Math.random() * 2}s`
                  }}
                >
                  {['0', '1'].map((n, j) => (
                    <div key={j} className="mb-2">{n}</div>
                  ))}
                </div>
              ))}
            </div>

            {/* Geometric Shapes */}
            <div className="absolute top-4 left-4 w-8 h-8 border-2 border-cyan-400 opacity-30 animate-pulse"></div>
            <div className="absolute top-8 right-8 w-6 h-6 border-2 border-purple-400 opacity-40 rotate-45"></div>
            <div className="absolute bottom-8 left-8 w-10 h-10 border-2 border-blue-400 opacity-25 animate-spin" style={{ animationDuration: '8s' }}></div>

            {/* VR Headset Image */}
            <div className="flex justify-center">
              <img src={vrImage} alt="VR Headset" className="relative z-10 object-cover" style={
                {width: '120%', height: '280px'}} />
            </div>

            {/* Floating Light Beams */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute w-1 h-full bg-gradient-to-b from-transparent via-cyan-400 to-transparent opacity-30 left-1/4 animate-pulse"></div>
              <div className="absolute w-1 h-full bg-gradient-to-b from-transparent via-purple-400 to-transparent opacity-30 right-1/3 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            </div>
          </div>
        </div>

        <style jsx>{`
          @keyframes fall {
            0% {
              transform: translateY(-100%);
            }
            100% {
              transform: translateY(200px);
            }
          }
        `}</style>

        {/* Scenarios Section */}
        <div className="mx-6 mb-4">
          <h2 className="text-white text-xl font-bold mb-1">Choose Your Experience</h2>
          <p className="text-white text-sm opacity-90">Select a scenario to understand the reality of addiction</p>
        </div>

        {/* Scenario Cards */}
        <div className="mx-6 mb-6 space-y-3">
          {scenarios.map((scenario, idx) => (
            <button
              key={idx}
              onClick={() => {
                setSelectedScenario(idx);
                setSelectedVideoData({
                  url: scenario.videoUrl,
                  title: scenario.videoTitle,
                  description: scenario.description
                });
                setShowVideo(true);
                // Extract duration from scenario duration string (e.g., "10 min")
                const durationMatch = scenario.duration.match(/\d+/);
                const durationMinutes = durationMatch ? parseInt(durationMatch[0]) : 10;
                logActivity('vr', `VR: ${scenario.title}`, 'VR Experience', durationMinutes);
              }}
              className={`w-full bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-white border-opacity-30 hover:bg-opacity-30 transition-all text-left ${
                selectedScenario === idx ? 'ring-2 ring-white bg-opacity-35' : ''
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="text-3xl flex-shrink-0">{scenario.icon}</div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="text-white font-bold text-base">{scenario.title}</h3>
                  </div>
                  <p className="text-white text-xs font-semibold opacity-80 mb-2">{scenario.subtitle}</p>
                  <p className="text-white text-sm opacity-90 leading-relaxed">{scenario.description}</p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Start Button removed: video starts immediately on scenario select */}

        {/* Information Card */}
        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 shadow-lg border border-white border-opacity-30">
            <div className="flex items-start gap-3">
              <div className="text-2xl">💡</div>
              <div>
                <h4 className="text-white font-semibold mb-2">Why VR Experiences?</h4>
                <ul className="text-white text-sm opacity-90 space-y-2">
                  <li>• <strong>See the reality</strong> - Experience real consequences without real harm</li>
                  <li>• <strong>Build empathy</strong> - Understand what addiction truly does</li>
                  <li>• <strong>Make informed choices</strong> - Knowledge is your best defense</li>
                  <li>• <strong>Stay motivated</strong> - Remember why staying clean matters</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Back Button */}
        <div className="mx-6 mb-6">
          <button 
            onClick={onBack}
            className="w-full bg-white bg-opacity-20 backdrop-blur-md rounded-full p-4 shadow-lg border border-white border-opacity-30 hover:bg-opacity-30 transition-all">
            <span className="text-white text-lg font-semibold">Back</span>
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-25px) translateX(15px);
          }
          50% {
            transform: translateY(-15px) translateX(-15px);
          }
          75% {
            transform: translateY(-35px) translateX(8px);
          }
        }
      `}</style>
    </div>
  );
}

// Add this entire function after VRExperienceScreen closes
function MindfulGamesScreen({ onBack, logActivity, onNavigateToScreen }) {
  const [particles] = useState(
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 4 + 3,
      delay: Math.random() * 2
    }))
  );

  const [selectedGame, setSelectedGame] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const [bubbles, setBubbles] = useState([]);
  const [score, setScore] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(120);
  const popSoundRef = useRef(null);
  
  const cardSymbols = [
    { id: 'lotus', icon: Flower2, color: 'text-pink-400' },
    { id: 'moon', icon: Moon, color: 'text-blue-300' },
    { id: 'cloud', icon: Cloud, color: 'text-gray-300' },
    { id: 'leaf', icon: Leaf, color: 'text-green-400' },
    { id: 'meditation', icon: Sparkles, color: 'text-purple-300' },
    { id: 'lotus2', icon: Flower2, color: 'text-rose-400' }
  ];
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [moves, setMoves] = useState(0);

  const games = [
    {
      title: 'Bubble Pop',
      subtitle: 'Calming bubble game',
      icon: (
        <svg width="64" height="64" viewBox="0 0 64 64" className="text-white">
          <circle cx="24" cy="28" r="8" fill="none" stroke="currentColor" strokeWidth="2.5"/>
          <circle cx="40" cy="36" r="6" fill="none" stroke="currentColor" strokeWidth="2.5"/>
          <circle cx="32" cy="42" r="5" fill="none" stroke="currentColor" strokeWidth="2"/>
        </svg>
      )
    },
    {
      title: 'Card Flip',
      subtitle: 'Memory game',
      icon: (
        <svg width="64" height="64" viewBox="0 0 64 64" className="text-white">
          <rect x="22" y="22" width="20" height="26" rx="3" fill="none" stroke="currentColor" strokeWidth="2.5"/>
          <text x="32" y="40" fontSize="20" fill="currentColor" textAnchor="middle">?</text>
        </svg>
      )
    },
    {
      title: 'Flappy Bird',
      subtitle: 'Calm focus game',
      icon: (
        <svg width="64" height="64" viewBox="0 0 64 64" className="text-white">
          <circle cx="28" cy="32" r="10" fill="none" stroke="currentColor" strokeWidth="2.5"/>
          <circle cx="30" cy="30" r="2" fill="currentColor"/>
          <path d="M 38 32 L 45 28 L 45 36 Z" fill="currentColor"/>
          <path d="M 28 22 Q 32 18 36 20" stroke="currentColor" strokeWidth="2" fill="none"/>
        </svg>
      )
    },
    {
  title: 'Water Sort',
  subtitle: 'Liquid puzzle game',
  icon: (
    <svg width="64" height="64" viewBox="0 0 64 64" className="text-white">
      <rect x="20" y="16" width="24" height="36" rx="2" fill="none" stroke="currentColor" strokeWidth="2.5"/>
      <path d="M24 40 L40 40" stroke="currentColor" strokeWidth="2"/>
      <path d="M24 32 L40 32" stroke="currentColor" strokeWidth="2"/>
    </svg>
  )
}
  ];

 const popBubble = (id, isBomb) => {
  if (isBomb) {
    // Bomb hit - lose points and show effect
    if (popSoundRef.current) {
      popSoundRef.current.currentTime = 0;
      popSoundRef.current.volume = 1;
      popSoundRef.current.playbackRate = 0.7; // Lower pitch for bomb
      popSoundRef.current.play().catch(err => console.log("Audio play failed:", err));
    }
    
    setScore(prev => Math.max(0, prev - 1)); // Lose 5 points, but don't go below 0
    
    // Visual shake effect (optional - add state for this)
    document.body.style.animation = 'shake 0.5s';
    setTimeout(() => {
      document.body.style.animation = '';
    }, 500);
  } else {
    // Regular bubble
    if (popSoundRef.current) {
      popSoundRef.current.currentTime = 0;
      popSoundRef.current.volume = 0.5;
      popSoundRef.current.playbackRate = 1;
      popSoundRef.current.play().catch(err => console.log("Audio play failed:", err));
    }
    
    setScore(prev => prev + 1);
  }
  
  setBubbles(prev => prev.filter(b => b.id !== id));
};

  const initCardGame = () => {
    const pairs = 6;
    const selectedSymbols = cardSymbols.slice(0, pairs);
    const deck = [...selectedSymbols, ...selectedSymbols]
      .map((symbol, index) => ({ ...symbol, uniqueId: index }))
      .sort(() => Math.random() - 0.5);
    setCards(deck);
    setFlippedCards([]);
    setMatchedCards([]);
    setMoves(0);
  };

  const flipCard = (id) => {
    if (flippedCards.length === 2 || flippedCards.includes(id) || matchedCards.includes(id)) return;
    
    const newFlipped = [...flippedCards, id];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(prev => prev + 1);
      const [first, second] = newFlipped;
      if (cards[first].id === cards[second].id) {
        setMatchedCards(prev => [...prev, first, second]);
        setFlippedCards([]);
      } else {
        setTimeout(() => setFlippedCards([]), 800);
      }
    }
  };

const startGame = () => {
  if (selectedGame === null) return;
  setIsPlaying(true);
  setScore(0);
  setTimeRemaining(120);
  
  // Log the activity (120 seconds = 2 minutes)
  if (logActivity) {
    logActivity('game', `Played ${games[selectedGame].title}`, 'Gamepad', 2);
  }
    
    if (selectedGame === 1) {
      initCardGame();
    } else if (selectedGame === 2) {
      initAudioContext();
      gameStateRef.current = {
        bird: { x: 80, y: 250, velocity: 0 },
        pipes: [],
        score: 0,
        frames: 0,
        gameOver: false,
        started: false
      };
      setGameScore(0);
      setIsGameOver(false);
      setGameStarted(false);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    }
  };

  const stopGame = () => {
  setIsPlaying(false);
  setSelectedGame(null);
  setBubbles([]);
};

  // Bubble generation effect
  useEffect(() => {
    if (!isPlaying || selectedGame !== 0) return; // Only for bubble pop game

    let bubbleCounter = 0;
    const bubbleInterval = setInterval(() => {
      const newBubble = {
        id: bubbleCounter++,
        x: Math.random() * 85 + 5, // 5% to 90% from left
        bottom: -10,
        size: Math.random() * 40 + 30, // 30px to 70px
        duration: Math.random() * 3 + 4, // 4-7 seconds to rise
        isBomb: Math.random() < 0.15, // 15% chance of bomb
        rotation: Math.random() * 360
      };
      setBubbles(prev => [...prev, newBubble]);
    }, 800); // Generate bubble every 800ms

    return () => clearInterval(bubbleInterval);
  }, [isPlaying, selectedGame]);

  // Timer effect for bubble game
  useEffect(() => {
    if (!isPlaying || selectedGame !== 0) return;

    const timerInterval = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          setIsPlaying(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerInterval);
  }, [isPlaying, selectedGame]);

  return (
    <div className="relative w-full min-h-screen overflow-auto bg-gradient-to-br from-blue-400 via-purple-400 to-purple-600">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="fixed rounded-full bg-white opacity-40 pointer-events-none"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animation: `float ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`
          }}
        />
      ))}

      <audio ref={popSoundRef} src={bubblePopSound} preload="auto" />

      <div className="relative z-10 pb-24 px-6">
        <div className="pt-8 pb-6">
          <div className="flex items-center gap-4">
            <button 
              onClick={onBack}
              className="w-10 h-10 rounded-full bg-white bg-opacity-20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-opacity-30 transition-all">
              <ArrowLeft className="w-5 h-5" 
              />
            </button>
            <h1 className="text-2xl font-bold text-white">Mindful Games</h1>
          </div>
        </div>

        <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-6 shadow-lg border border-white border-opacity-30">
          <div className="flex items-center justify-center gap-4 mb-6 pb-4 border-b border-white border-opacity-30">
            <svg width="40" height="40" viewBox="0 0 40 40" className="text-white">
              <circle cx="20" cy="18" r="6" fill="none" stroke="currentColor" strokeWidth="2"/>
              <circle cx="17" cy="16" r="1.5" fill="currentColor"/>
              <circle cx="23" cy="16" r="1.5" fill="currentColor"/>
              <path d="M 17 21 Q 20 23 23 21" stroke="currentColor" strokeWidth="1.5" fill="none"/>
            </svg>
            <h2 className="text-white text-2xl font-bold">MINDFUL GAMES</h2>
            <Gamepad2 className="w-10 h-10 text-white" />
          </div>

          <div className="space-y-3 mb-6">
            {games.map((game, idx) => (
 <button
  key={idx}
  onClick={() => {
    if (idx === 3) { // Water Sort is the 4th game (index 3)
      onNavigateToScreen('watersort');
      setIsPlaying(false);
      setSelectedGame(null);
    } else {
      setSelectedGame(idx);
    }
  }}
  className={`w-full bg-white bg-opacity-15 backdrop-blur-sm rounded-2xl p-4 shadow-md border-2 transition-all hover:bg-opacity-25 ${
    selectedGame === idx
      ? 'border-white bg-opacity-30 scale-105'
      : 'border-white border-opacity-30'
  }`}
>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 flex items-center justify-center">
                    {game.icon}
                  </div>
                  <div className="text-left">
                    <h3 className="text-white text-lg font-bold">{game.title}</h3>
                    <p className="text-white text-sm opacity-90">{game.subtitle}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <button 
            onClick={startGame}
            className={`w-full bg-white bg-opacity-30 backdrop-blur-sm rounded-full p-5 shadow-lg border-2 border-white border-opacity-40 transition-all ${
              selectedGame !== null ? 'hover:bg-opacity-40' : 'opacity-50 cursor-not-allowed'
            }`}
          >
            <span className="text-white text-xl font-bold">Start</span>
          </button>
        </div>
      </div>

      {isPlaying && (
        <div className="fixed inset-0 z-50 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 overflow-hidden">
          {selectedGame === 0 && (
            <div className="relative w-full h-full">
              <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
                <div className="bg-white bg-opacity-30 backdrop-blur-md rounded-full px-6 py-3">
                  <span className="text-white text-xl font-bold">Score: {score}</span>
                </div>
                <div className="bg-white bg-opacity-30 backdrop-blur-md rounded-full px-6 py-3">
                  <span className="text-white text-xl font-bold">
                    Time: {Math.floor(timeRemaining / 60)}:{(timeRemaining % 60).toString().padStart(2, '0')}
                  </span>
                </div>
                <button 
                  onClick={stopGame}
                  className="bg-red-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-red-600 transition-all"
                >
                  Stop
                </button>
              </div>

              {/* WARNING MESSAGE */}
    <div className="absolute top-20 left-1/2 transform -translate-x-1/2 z-10 pointer-events-none">
      <div className="bg-red-500 bg-opacity-90 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
        ⚠️ Avoid the Bombs! (-1 point)
      </div>
    </div>
              
              {timeRemaining > 0 ? (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <p className="text-white text-2xl font-bold opacity-50">Tap the bubbles!</p>
                </div>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
                  <div className="bg-white rounded-3xl p-8 text-center">
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">🎉 Game Over!</h2>
                    <p className="text-xl text-gray-600 mb-4">You popped {score} bubbles!</p>
                    <div className="flex gap-4 justify-center">
                      <button 
                        onClick={startGame}
                        className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-3 rounded-full font-semibold"
                      >
                        Play Again
                      </button>
                      <button 
                        onClick={stopGame}
                        className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 py-3 rounded-full font-semibold"
                      >
                        Back to Home
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {bubbles.map(bubble => (
  <button
    key={bubble.id}
    onClick={() => popBubble(bubble.id, bubble.isBomb)}
    className={`absolute rounded-full border-4 hover:scale-110 transition-transform shadow-lg ${
      bubble.isBomb ? 'animate-pulse' : ''
    }`}
    style={{
      left: `${bubble.x}%`,
      bottom: `${bubble.bottom}%`,
      width: `${bubble.size}px`,
      height: `${bubble.size}px`,
      background: bubble.isBomb 
        ? 'linear-gradient(135deg, #ff4444 0%, #cc0000 50%, #880000 100%)'
        : 'rgba(173, 216, 230, 0.8)',
      borderColor: bubble.isBomb 
        ? 'rgba(255, 100, 100, 0.9)' 
        : 'rgba(0, 191, 255, 0.9)',
      boxShadow: bubble.isBomb
        ? 'inset 0 0 20px rgba(255, 0, 0, 0.7), 0 0 20px rgba(255, 0, 0, 0.5)'
        : 'inset 0 0 10px rgba(255, 255, 255, 0.7)',
      animation: `rise ${bubble.duration}s linear`,
      animationFillMode: 'forwards',
      transform: bubble.isBomb ? `rotate(${bubble.rotation}deg)` : 'none'
    }}
  >
    {bubble.isBomb && (
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-2xl font-bold text-white drop-shadow-lg">💣</span>
      </div>
    )}
  </button>
))}
            </div>
          )}

          {selectedGame === 1 && (
            <div className="relative w-full h-full p-6 overflow-y-auto">
              <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
                <div className="bg-white bg-opacity-30 backdrop-blur-md rounded-full px-6 py-3">
                  <span className="text-white text-xl font-bold">Moves: {moves}</span>
                </div>
                <div className="bg-white bg-opacity-30 backdrop-blur-md rounded-full px-6 py-3">
                  <span className="text-white text-xl font-bold">Pairs: {matchedCards.length / 2}/6</span>
                </div>
                <button 
                  onClick={stopGame}
                  className="bg-red-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-red-600 transition-all"
                >
                  Stop
                </button>
              </div>

              <div className="mt-24 grid grid-cols-4 gap-4 max-w-2xl mx-auto">
                {cards.map((card, index) => {
                  const isFlipped = flippedCards.includes(index) || matchedCards.includes(index);
                  const Icon = card.icon;
                  
                  return (
                    <button
                      key={card.uniqueId}
                      onClick={() => flipCard(index)}
                      className={`aspect-square rounded-2xl flex items-center justify-center transition-all duration-300 transform hover:scale-105 ${
                        isFlipped
                          ? 'bg-white shadow-lg'
                          : 'bg-white bg-opacity-30 backdrop-blur-md'
                      } ${matchedCards.includes(index) ? 'opacity-50' : ''}`}
                      disabled={flippedCards.length === 2}
                    >
                      {isFlipped ? (
                        <Icon className={`w-12 h-12 ${card.color}`} strokeWidth={1.5} />
                      ) : (
                        <Sparkles className="w-8 h-8 text-white" />
                      )}
                    </button>
                  );
                })}
              </div>

              {matchedCards.length === 12 && (
                <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
                  <div className="bg-white rounded-3xl p-8 text-center">
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">🎉 You Win!</h2>
                    <p className="text-xl text-gray-600 mb-4">Completed in {moves} moves</p>
                    <button 
                      onClick={stopGame}
                      className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 py-3 rounded-full font-semibold"
                    >
                      Play Again
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
{selectedGame === 2 && (
  <div className="relative w-full h-full flex items-center justify-center">
    <div className="relative" style={{ width: '400px', height: '600px' }}>
      <iframe
        src="/flappy-bird.html"
        width="400"
        height="600"
        className="border-4 border-gray-800 rounded-lg shadow-2xl"
        title="Flappy Bird Game"
      />
      
      <button 
        onClick={(e) => {
          e.stopPropagation();
          stopGame();
        }}
        className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-full font-semibold hover:bg-red-600 transition-all z-10"
      >
        Stop
      </button>
    </div>
  </div>
)}
        </div>
      )}

<style>{`
  @keyframes float {
    0%, 100% {
      transform: translateY(0) translateX(0);
    }
    25% {
      transform: translateY(-25px) translateX(15px);
    }
    50% {
      transform: translateY(-15px) translateX(-15px);
    }
    75% {
      transform: translateY(-35px) translateX(8px);
    }
  }
  @keyframes rise {
    from {
      bottom: -10%;
      opacity: 0.8;
    }
    to {
      bottom: 110%;
      opacity: 0;
    }
  }
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
    20%, 40%, 60%, 80% { transform: translateX(5px); }
  }
`}</style>
    </div>
  );
}

// Meditation Page function
function MeditationScreen({ onBack, logActivity }) {
  const [particles] = useState(
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 4 + 3,
      delay: Math.random() * 2
    }))
  );

  const [selectedDuration, setSelectedDuration] = useState(null);
  const [selectedType, setSelectedType] = useState(null);
  const [isMeditating, setIsMeditating] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [initialMeditationDuration, setInitialMeditationDuration] = useState(0);
  const [customMinutes, setCustomMinutes] = useState(15);
  const audioRef = useRef(null);

  // Debug: Log audio files on mount
  useEffect(() => {
    console.log('Meditation Component Mounted');
    console.log('2min audio:', meditationAudio2Min);
    console.log('5min audio:', meditationAudio5Min);
    console.log('10min audio:', meditationAudio10Min);
  }, []);

  const durations = ['2 min', '5 min', '10 min', 'Custom'];

  const meditationTypes = [
    {
      icon: '🧘',
      title: 'Guided Meditation',
      subtitle: 'Breath guided, relaxing',
      description: 'Voice guided, relaxing'
    },
    {
      icon: '🌀',
      title: 'Breath Focus Body Scan',
      subtitle: 'Rhythm breathing + calm music',
      description: 'Rhythm breathing + calm music'
    },
    {
      icon: '🎧',
      title: 'Music Only',
      subtitle: 'Calm ambient or nature sounds',
      description: 'Calm ambient or nature sounds'
    }
  ];

  const recommendations = [
    '5-Min Evening Calm',
    'Stress Relief Quick Session'
  ];

  // Meditation timer effect
  useEffect(() => {
    if (!isMeditating || timeRemaining <= 0) {
      return;
    }
    
    const timer = setTimeout(() => {
      setTimeRemaining(timeRemaining - 1);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, [isMeditating, timeRemaining]);

  // Handle meditation completion
  useEffect(() => {
    if (isMeditating && timeRemaining === 0) {
      setIsMeditating(false);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
      alert('Meditation complete! Great job! 🌟');
      if (logActivity) {
        const meditationDurationMinutes = Math.round(initialMeditationDuration / 60);
        logActivity('meditation', 'Completed meditation session', 'Meditation', meditationDurationMinutes);
      }
    }
  }, [isMeditating, timeRemaining, logActivity, initialMeditationDuration]);

  return (
    <div className="relative w-full min-h-screen overflow-auto bg-gradient-to-br from-blue-400 via-purple-400 to-purple-600">
      {/* Audio element for meditation */}
      <audio 
        ref={audioRef} 
        crossOrigin="anonymous"
        controlsList="nodownload"
        onCanPlay={() => console.log('Audio can play')}
        onLoadedMetadata={() => console.log('Audio metadata loaded')}
        onError={(e) => console.error('Audio error:', e.target.error)}
        onEnded={() => {
          console.log('Audio ended');
          if (isMeditating) {
            setIsMeditating(false);
          }
        }} 
      />
      
      {/* Floating Particles Background */}
      {particles.map(particle => (
        <div
          key={particle.id}
          className="fixed rounded-full bg-white opacity-40 pointer-events-none"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animation: `float ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`
          }}
        />
      ))}

      <div className="relative z-10 pb-24">
        {/* Header */}
        <div className="pt-8 pb-6 px-6">
          <div className="flex items-center gap-4">
            <button 
              onClick={onBack}
              className="w-10 h-10 rounded-full bg-white bg-opacity-20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-opacity-30 transition-all">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-2xl font-bold text-white">Meditation Session</h1>
          </div>
        </div>

        {/* Featured Meditation */}
        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-5 shadow-lg border border-white border-opacity-30">
            <h3 className="text-white text-base font-semibold mb-4">Featured Meditation</h3>
            
            <div className="bg-white bg-opacity-15 rounded-2xl p-4">
              <div className="flex gap-4">
                {/* Icon */}
                <div className="w-20 h-20 bg-white bg-opacity-30 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg width="48" height="48" viewBox="0 0 48 48" className="text-white">
                    <circle cx="24" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2"/>
                    <path d="M 24 12 L 24 20" stroke="currentColor" strokeWidth="2"/>
                    <path d="M 20 12 L 28 12" stroke="currentColor" strokeWidth="2"/>
                    <path d="M 22 10 L 26 10" stroke="currentColor" strokeWidth="2"/>
                    <path d="M 22 14 L 26 14" stroke="currentColor" strokeWidth="2"/>
                    <circle cx="24" cy="28" r="3" fill="currentColor"/>
                    <path d="M 15 35 Q 15 30 20 28 Q 22 27 24 27 Q 26 27 28 28 Q 33 30 33 35" fill="none" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                </div>
                
                {/* Content */}
                <div className="flex-1">
                  <h4 className="text-white font-bold text-lg mb-1">"Calm Your Mind in 2 Minutes"</h4>
                  <p className="text-white text-sm opacity-90 mb-3">Soft intro, breathing guidance</p>
                  <button 
                    onClick={() => {
                      console.log('Featured Meditation clicked, audio file:', meditationAudio2Min);
                      setSelectedDuration(0);
                      setSelectedType(0);
                      const durationInSeconds = 120;
                      setTimeRemaining(durationInSeconds);
                      setInitialMeditationDuration(durationInSeconds);
                      setIsMeditating(true);
                      if (audioRef.current) {
                        audioRef.current.src = meditationAudio2Min;
                        const playPromise = audioRef.current.play();
                        if (playPromise !== undefined) {
                          playPromise
                            .then(() => console.log('Audio playing successfully'))
                            .catch(error => console.error('Error playing audio:', error));
                        }
                      }
                      logActivity('meditation', 'Started Guided Meditation - 2 minutes', 'Meditation');
                    }}
                    className="flex items-center gap-2 bg-white bg-opacity-30 hover:bg-opacity-40 px-4 py-2 rounded-full transition-all">
                    <Play className="w-4 h-4 text-white" />
                    <span className="text-white text-sm font-semibold">Start</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Choose Duration */}
        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-5 shadow-lg border border-white border-opacity-30">
            <h3 className="text-white text-lg font-semibold mb-4">Choose Duration</h3>
            
            <div className="grid grid-cols-4 gap-3">
              {durations.map((duration, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => {
                    console.log('Duration button clicked:', idx);
                    setSelectedDuration(idx);
                    console.log('selectedDuration set to:', idx);
                  }}
                  className={selectedDuration === idx ? 'bg-white bg-opacity-40 text-white py-3 px-2 rounded-xl font-semibold' : 'bg-white bg-opacity-15 text-white py-3 px-2 rounded-xl font-semibold hover:bg-opacity-25'}
                >
                  {duration}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Meditation Types */}
        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-5 shadow-lg border border-white border-opacity-30">
            <h3 className="text-white text-lg font-semibold mb-4">Meditation Types</h3>
            
            <div className="space-y-3">
              {meditationTypes.map((type, idx) => {
                const isSelected = selectedType === idx;
                return (
                <button
                  type="button"
                  key={idx}
                  onClick={() => {
                    console.log('Type button clicked:', idx);
                    setSelectedType(idx);
                  }}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '12px',
                    padding: '16px',
                    borderRadius: '16px',
                    backgroundColor: isSelected ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.15)',
                    border: isSelected ? '2px solid white' : 'none',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => { if (!isSelected) e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.25)'; }}
                  onMouseLeave={(e) => { if (!isSelected) e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.15)'; }}
                >
                  <div style={{ fontSize: '32px', flexShrink: 0 }}>{type.icon}</div>
                  <div style={{ flex: 1, textAlign: 'left' }}>
                    <h4 style={{ color: 'white', fontWeight: 'bold', fontSize: '16px', marginBottom: '8px' }}>{type.title}</h4>
                    <p style={{ color: 'white', fontSize: '14px', opacity: 0.9 }}>{type.subtitle}</p>
                    <p style={{ color: 'white', fontSize: '12px', opacity: 0.8, marginTop: '8px' }}>{type.description}</p>
                  </div>
                </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Recommended for You */}
        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-5 shadow-lg border border-white border-opacity-30">
            <h3 className="text-white text-lg font-semibold mb-4">Recommended for You</h3>
            
            <div className="space-y-2">
              {recommendations.map((rec, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 text-white"
                >
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span className="text-sm">{rec}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Custom Duration Input */}
{selectedDuration === 3 && (
  <div className="mx-6 mb-6">
    <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 shadow-lg border border-white border-opacity-30">
      <label className="text-white text-sm font-semibold mb-2 block">Enter Minutes</label>
      <input
        type="number"
        min="1"
        max="60"
        value={customMinutes}
        onChange={(e) => setCustomMinutes(Math.max(1, Math.min(60, parseInt(e.target.value) || 1)))}
        className="w-full bg-white bg-opacity-30 backdrop-blur-sm rounded-xl px-4 py-3 text-white text-center text-2xl font-bold focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
      />
    </div>
  </div>
)}

{/* Start Meditation Button */}
<div className="mx-6 mb-6">
  <button 
    type="button"
    onClick={() => {
      console.log('START MEDITATION clicked');
      console.log('selectedDuration:', selectedDuration);
      console.log('selectedType:', selectedType);
      const minutes = selectedDuration === 0 ? 2 : 
                     selectedDuration === 1 ? 5 : 
                     selectedDuration === 2 ? 10 : 
                     customMinutes;
      console.log('Starting meditation for', minutes, 'minutes');
      
      const durationInSeconds = minutes * 60;
      setTimeRemaining(durationInSeconds);
      setInitialMeditationDuration(durationInSeconds);
      setIsMeditating(true);
      
      // Play corresponding audio based on meditation type and duration
      let audioFile = null;
      
      // Guided Meditation (selectedType === 0)
      if (selectedType === 0) {
        if (selectedDuration === 0) {
          audioFile = meditationAudio2Min;
        } else if (selectedDuration === 1) {
          audioFile = meditationAudio5Min;
        } else if (selectedDuration === 2) {
          audioFile = meditationAudio10Min;
        } else if (selectedDuration === 3) {
          // Custom duration - always use 60min audio
          audioFile = meditationAudio60Min;
        }
      }
      // Body Scan (selectedType === 1)
      else if (selectedType === 1) {
        if (selectedDuration === 0) {
          audioFile = bodyScanAudio2Min;
        } else if (selectedDuration === 1) {
          audioFile = bodyScanAudio5Min;
        } else if (selectedDuration === 2) {
          audioFile = bodyScanAudio10Min;
        } else if (selectedDuration === 3) {
          // Custom duration - always use 60min body scan audio
          audioFile = bodyScanAudio60Min;
        }
      }
      // Music Only (selectedType === 2) - play nature sound for any duration
      else if (selectedType === 2) {
        audioFile = natureSoundAudio;
      }
      
      console.log('Audio file to play:', audioFile);
      
      // Play audio if Guided Meditation (type 0), Body Scan (type 1), or Music Only (type 2) is selected
      if ((selectedType === 0 || selectedType === 1 || selectedType === 2) && audioFile) {
        if (audioRef.current) {
          audioRef.current.src = audioFile;
          const playPromise = audioRef.current.play();
          if (playPromise !== undefined) {
            playPromise
              .then(() => console.log('Audio playing successfully'))
              .catch(error => console.error('Error playing audio:', error));
          }
        }
      } else {
        console.log('No audio playback for meditation type:', selectedType);
      }
      
      logActivity('meditation', `Started ${selectedType !== null ? meditationTypes[selectedType].title : 'Meditation'} - ${minutes} minutes`, 'Meditation');
    }}
    disabled={selectedDuration === null || selectedType === null}
    className={`w-full rounded-full p-5 shadow-xl border-2 border-white border-opacity-40 transition-all ${
      selectedDuration === null || selectedType === null
        ? 'bg-gray-400 cursor-not-allowed opacity-50'
        : 'bg-gradient-to-r from-green-500 to-emerald-600 hover:shadow-2xl'
    }`}>
    <span className="text-white text-xl font-bold">START MEDITATION</span>
  </button>
</div>

        {/* Meditation Active Modal */}
        {isMeditating && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black bg-opacity-70">
            <div className="w-full max-w-md bg-gradient-to-br from-indigo-900 via-purple-900 to-blue-900 rounded-3xl shadow-2xl overflow-hidden border-2 border-white border-opacity-20">
              <div className="bg-black bg-opacity-30 p-5 flex items-center justify-between">
                <div>
                  <h3 className="text-white text-lg font-bold">Meditation in Progress</h3>
                  <p className="text-white text-sm opacity-80">Stay focused and breathe</p>
                </div>
                <button 
                  onClick={() => {
                    if (window.confirm('Are you sure you want to end this meditation session?')) {
                      if (audioRef.current) {
                        audioRef.current.pause();
                        audioRef.current.currentTime = 0;
                      }
                      setIsMeditating(false);
                      setTimeRemaining(0);
                    }
                  }}
                  className="w-8 h-8 rounded-full bg-white bg-opacity-20 hover:bg-opacity-30 flex items-center justify-center transition-all"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="p-8 text-center">
                {/* Timer Display - REPLACE THIS SECTION */}
                <div className="w-32 h-32 mx-auto mb-6 rounded-full flex items-center justify-center backdrop-blur-sm border-4 border-white border-opacity-30 overflow-hidden">
                  <img
                    src={
                      // Use a safe fallback image for meditation sessions. If a specific image
                      // per meditation type is needed later, replace this with a mapping.
                      natureImage
                    }
                    alt="Meditation"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Selected Type Display */}
                {selectedType !== null && (
                  <div className="mb-6">
                    <div className="text-5xl mb-3">{meditationTypes[selectedType].icon}</div>
                    <h2 className="text-white text-xl font-bold mb-2">{meditationTypes[selectedType].title}</h2>
                    <p className="text-white text-sm opacity-80">{meditationTypes[selectedType].description}</p>
                  </div>
                )}

                {/* Progress Bar */}
                <div className="w-full bg-white bg-opacity-20 rounded-full h-2 mb-6 overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-green-400 to-emerald-500 transition-all duration-1000"
                    style={{ 
                      width: `${((selectedDuration === 0 ? 120 : 
                                 selectedDuration === 1 ? 300 : 
                                 selectedDuration === 2 ? 600 : 
                                 customMinutes * 60) - timeRemaining) / 
                                (selectedDuration === 0 ? 120 : 
                                 selectedDuration === 1 ? 300 : 
                                 selectedDuration === 2 ? 600 : 
                                 customMinutes * 60) * 100}%` 
                    }}
                  />
                </div>

                {/* Meditation Tips */}
                <div className="bg-white bg-opacity-10 rounded-2xl p-4 mb-6">
                  <p className="text-white text-sm">
                    {timeRemaining > 180 ? '💫 Focus on your breath. Let thoughts come and go.' :
                     timeRemaining > 60 ? '🌟 You\'re doing great. Stay present in this moment.' :
                     '✨ Almost there. Feel the peace within you.'}
                  </p>
                </div>

                <button 
                  onClick={() => {
                    if (window.confirm('Are you sure you want to end this meditation session?')) {
                      if (audioRef.current) {
                        audioRef.current.pause();
                        audioRef.current.currentTime = 0;
                      }
                      setIsMeditating(false);
                      setTimeRemaining(0);
                    }
                  }}
                  className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg transition-all"
                >
                  End Session
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tips Card */}
        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-white border-opacity-30">
            <div className="flex items-start gap-3">
              <div className="text-2xl">💡</div>
              <div>
                <h4 className="text-white font-semibold mb-2">Meditation Tips</h4>
                <ul className="text-white text-sm opacity-90 space-y-1">
                  <li>• Find a quiet, comfortable space</li>
                  <li>• Sit or lie in a relaxed position</li>
                  <li>• Focus on your breath</li>
                  <li>• Let thoughts pass without judgment</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-25px) translateX(15px);
          }
          50% {
            transform: translateY(-15px) translateX(-15px);
          }
          75% {
            transform: translateY(-35px) translateX(8px);
          }
        }
      `}</style>
    </div>
  );
}

// Relaxing Music Screen function
function RelaxingMusicScreen({ onBack, logActivity }) {
  const [particles] = useState(
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 4 + 3,
      delay: Math.random() * 2
    }))
  );

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [barHeights, setBarHeights] = useState([20, 32, 40, 48, 40, 32, 20]);
  const audioRef = useRef(null);
  const analyzerRef = useRef(null);
  const audioContextRef = useRef(null);
  const animationIdRef = useRef(null);

  const categories = [
  {
    title: 'Nature Sounds',
    audio: natureAudio,
    image: natureImage,
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" className="text-white">
        <path d="M 32 50 L 32 30 M 32 30 L 24 35 L 32 30 L 40 35 M 24 35 L 20 30 L 24 35 L 24 45 M 40 35 L 44 30 L 40 35 L 40 45" 
          stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M 28 50 L 36 50" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
      </svg>
    )
  },
  {
    title: 'Forest Sounds',
    audio: forestSoundAudio,
    image: forestImage,
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" className="text-white">
        <circle cx="32" cy="28" r="12" fill="none" stroke="currentColor" strokeWidth="2.5"/>
        <path d="M 32 40 L 32 50" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M 28 50 L 36 50" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
        <path d="M 25 28 L 20 32 M 39 28 L 44 32" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    )
  },
  {
    title: 'Ocean Waves',
    audio: oceanSoundAudio,
    image: oceanImage,
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" className="text-white">
        <path d="M 15 35 Q 20 30 25 35 T 35 35 T 45 35 T 55 35" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M 18 40 Q 23 35 28 40 T 38 40 T 48 40" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M 20 45 Q 25 40 30 45 T 40 45 T 50 45" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      </svg>
    )
  },
  {
    title: 'Mountain Breeze',
    audio: mountainSoundAudio,
    image: mountainImage,
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" className="text-white">
        <path d="M 20 45 L 32 25 L 44 45 Z" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/>
        <path d="M 15 45 L 25 35 L 32 42" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/>
        <path d="M 49 45 L 39 35 L 35 39" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/>
        <path d="M 20 45 L 44 45" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      </svg>
    )
  },
  {
    title: 'Fireplace Sounds',
    audio: fireplaceSoundAudio,
    image: fireplaceImage,
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" className="text-white">
        <path d="M 32 45 Q 28 40 28 35 Q 28 30 32 25 Q 36 30 36 35 Q 36 40 32 45 Z" 
          fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/>
        <path d="M 25 48 L 32 48 L 39 48" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M 23 50 L 41 50" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
        <path d="M 29 30 Q 30 28 31 30" fill="none" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    )
  },
  {
    title: 'Soothing Music',
    audio: sootingMusicAudio,
    image: soothingImage,
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" className="text-white">
        <circle cx="26" cy="42" r="6" fill="none" stroke="currentColor" strokeWidth="2.5"/>
        <circle cx="38" cy="38" r="6" fill="none" stroke="currentColor" strokeWidth="2.5"/>
        <path d="M 32 42 L 32 22 M 44 38 L 44 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      </svg>
    )
  }
];

  // Setup audio analyzer when audio starts playing
  useEffect(() => {
    if (!isPlaying || !audioRef.current) {
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
      return;
    }

    const setupAudioAnalyzer = () => {
      try {
        if (!audioContextRef.current) {
          const audioContext = new (window.AudioContext || window.webkitAudioContext)();
          audioContextRef.current = audioContext;
          
          const analyzer = audioContext.createAnalyser();
          analyzer.fftSize = 256;
          analyzerRef.current = analyzer;

          const source = audioContext.createMediaElementAudioSource(audioRef.current);
          source.connect(analyzer);
          analyzer.connect(audioContext.destination);
        }

        const analyzer = analyzerRef.current;
        const dataArray = new Uint8Array(analyzer.frequencyBinCount);

        const updateBars = () => {
          analyzer.getByteFrequencyData(dataArray);
          
          // Map frequency data to bar heights
          const newHeights = [
            Math.max(20, (dataArray[2] / 255) * 60 + 20),
            Math.max(32, (dataArray[5] / 255) * 60 + 20),
            Math.max(40, (dataArray[8] / 255) * 60 + 20),
            Math.max(48, (dataArray[12] / 255) * 60 + 20),
            Math.max(40, (dataArray[8] / 255) * 60 + 20),
            Math.max(32, (dataArray[5] / 255) * 60 + 20),
            Math.max(20, (dataArray[2] / 255) * 60 + 20)
          ];

          setBarHeights(newHeights);
          animationIdRef.current = requestAnimationFrame(updateBars);
        };

        updateBars();
      } catch (error) {
        console.log('Audio analyzer setup error (may be due to CORS or browser restrictions):', error);
        // Fallback to regular animation if audio analysis fails
        setBarHeights([20, 32, 40, 48, 40, 32, 20]);
      }
    };

    setupAudioAnalyzer();

    return () => {
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
    };
  }, [isPlaying]);

  return (
    <div className="relative w-full min-h-screen overflow-auto bg-gradient-to-br from-blue-400 via-purple-400 to-purple-600">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="fixed rounded-full bg-white opacity-40 pointer-events-none"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animation: `float ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`
          }}
        />
      ))}

      <div className="relative z-10 pb-24">
        <div className="pt-8 pb-6 px-6">
          <div className="flex items-center gap-4">
            <button 
              onClick={onBack}
              className="w-10 h-10 rounded-full bg-white bg-opacity-20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-opacity-30 transition-all">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-2xl font-bold text-white">Relaxing Music</h1>
          </div>
        </div>

        <div className="mx-6 mb-4">
          <h2 className="text-white text-xl font-semibold">Select Category</h2>
        </div>

        <div className="mx-6 mb-6">
          <div className="grid grid-cols-2 gap-4">
            {categories.map((category, idx) => (
              <button
                key={idx}
                onClick={() => {
  setSelectedCategory(idx);
  setIsPlaying(true);
  if (logActivity) {
    // Estimate 10 minutes of listening for tracking purposes
    logActivity('music', `Listening to ${category.title}`, 'Music', 10);
  }
}}
                className={`bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-6 shadow-lg border-2 transition-all ${
                  selectedCategory === idx
                    ? 'border-white bg-opacity-35 scale-105'
                    : 'border-white border-opacity-30 hover:bg-opacity-30'
                }`}
              >
                <div className="flex flex-col items-center gap-3">
                  <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
            <img 
              src={category.image} 
              alt={category.title}
              className="w-full h-full object-cover"
            />
          </div>
          <h3 className="text-white text-base font-semibold text-center leading-tight">
            {category.title}
          </h3>
        </div>
      </button>
    ))}
  </div>
</div>

        {isPlaying && selectedCategory !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black bg-opacity-50">
            <audio 
              ref={audioRef}
              src={categories[selectedCategory].audio}
              loop
              autoPlay
            />
            <div className="w-full max-w-md bg-white bg-opacity-95 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden">
              <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-6">
                <h3 className="text-white text-xl font-bold text-center mb-2">Now Playing</h3>
                <p className="text-white text-center opacity-90">Relax and let the music calm your mind</p>
              </div>

              <div className="p-8 text-center">
                <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden shadow-lg">
  <img 
    src={categories[selectedCategory].image} 
    alt={categories[selectedCategory].title}
    className="w-full h-full object-cover"
  />
</div>
                <h2 className="text-gray-800 text-2xl font-bold mb-2">{categories[selectedCategory].title}</h2>
                <p className="text-gray-600 text-sm mb-6">Playing peaceful sounds to help you relax</p>

{/* Audio-reactive visualizer bars */}
<div className="flex items-center justify-center gap-1 mb-8 h-12">
  {barHeights.map((height, idx) => (
    <div 
      key={idx}
      className="w-2 bg-gradient-to-t from-blue-400 to-purple-400 rounded-full transition-all duration-75 ease-out"
      style={{
        height: `${height}px`,
        minHeight: '8px'
      }}
    ></div>
  ))}
</div>

                <div className="flex gap-3 justify-center">
                  <button 
                    onClick={() => {
                      setIsPlaying(false);
                      setSelectedCategory(null);
                    }}
                    className="flex-1 bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all"
                  >
                    Stop
                  </button>
                  <button 
                    onClick={() => setIsPlaying(false)}
                    className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 shadow-lg border border-white border-opacity-30">
            <div className="flex items-start gap-3">
              <div className="text-2xl">🎵</div>
              <div>
                <h4 className="text-white font-semibold mb-2">Benefits of Relaxing Music</h4>
                <ul className="text-white text-sm opacity-90 space-y-1">
                  <li>• Reduces stress and anxiety</li>
                  <li>• Improves focus and concentration</li>
                  <li>• Helps with sleep quality</li>
                  <li>• Creates a peaceful atmosphere</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

<style>{`
  @keyframes float {
    0%, 100% {
      transform: translateY(0) translateX(0);
    }
    25% {
      transform: translateY(-25px) translateX(15px);
    }
    50% {
      transform: translateY(-15px) translateX(-15px);
    }
    75% {
      transform: translateY(-35px) translateX(8px);
    }
  }

  @keyframes wave1 {
    0%, 100% { height: 20px; }
    50% { height: 32px; }
  }

  @keyframes wave2 {
    0%, 100% { height: 32px; }
    50% { height: 44px; }
  }

  @keyframes wave3 {
    0%, 100% { height: 40px; }
    50% { height: 48px; }
  }

  @keyframes wave4 {
    0%, 100% { height: 48px; }
    50% { height: 40px; }
  }

  @keyframes wave5 {
    0%, 100% { height: 40px; }
    50% { height: 48px; }
  }

  @keyframes wave6 {
    0%, 100% { height: 32px; }
    50% { height: 44px; }
  }

  @keyframes wave7 {
    0%, 100% { height: 20px; }
    50% { height: 32px; }
  }
`}</style>
    </div>
  );
}

// Breathing Pattern Screen function
function BreathingPatternScreen({ onBack, logActivity }) {
  const [particles] = useState(
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 4 + 3,
      delay: Math.random() * 2
    }))
  );

  const [selectedPattern, setSelectedPattern] = useState(null);
  const [isBreathing, setIsBreathing] = useState(false);
  const [breathPhase, setBreathPhase] = useState('inhale');
  const [breathCount, setBreathCount] = useState(4);
  const [cycleCount, setCycleCount] = useState(0);
  const videoRef = useRef(null);

  const patterns = [
    {
      title: '4-4-4-4 Box Breathing',
      description: 'Inhale 4, Hold 4, Exhale 4, Hold 4',
      detail: 'Equal timing, reduces stress',
      icon: '📦',
      sequence: [
        { phase: 'inhale', duration: 4 },
        { phase: 'hold', duration: 4 },
        { phase: 'exhale', duration: 4 },
        { phase: 'hold', duration: 4 }
      ]
    },
    {
      title: '4-7-8 Relaxing Breath',
      description: 'Inhale 4, Hold 7, Exhale 8',
      detail: 'Calming, helps with sleep',
      icon: '😴',
      sequence: [
        { phase: 'inhale', duration: 4 },
        { phase: 'hold', duration: 7 },
        { phase: 'exhale', duration: 8 }
      ]
    },
    {
      title: '5-5 Simple Breathing',
      description: 'Inhale 5, Exhale 5',
      detail: 'Easy to follow, quick relief',
      icon: '🌬️',
      sequence: [
        { phase: 'inhale', duration: 5 },
        { phase: 'exhale', duration: 5 }
      ]
    },
    {
      title: '3-3-3-3 Quick Calm',
      description: 'Inhale 3, Hold 3, Exhale 3, Hold 3',
      detail: 'Fast stress relief',
      icon: '⚡',
      sequence: [
        { phase: 'inhale', duration: 3 },
        { phase: 'hold', duration: 3 },
        { phase: 'exhale', duration: 3 },
        { phase: 'hold', duration: 3 }
      ]
    },
    {
      title: '6-2-6-2 Balanced Deep Breathing',
      description: 'Inhale 6, Hold 2, Exhale 6, Hold 2',
      detail: 'Balanced relaxation technique',
      icon: '🧘',
      sequence: [
        { phase: 'inhale', duration: 6 },
        { phase: 'hold', duration: 2 },
        { phase: 'exhale', duration: 6 },
        { phase: 'hold', duration: 2 }
      ]
    },
    {
  title: '2-2-4 Gentle Breathing',
  description: 'Inhale 2, Hold 2, Exhale 4',
  detail: 'Gentle calming technique',
  icon: '🌙',
  sequence: [
    { phase: 'inhale', duration: 2 },
    { phase: 'hold', duration: 2 },
    { phase: 'exhale', duration: 4 }
  ]
}
  ];

  useEffect(() => {
    if (!isBreathing || selectedPattern === null) return;

    // Skip breathing timer for video-based patterns (0 = 4-4-4-4, 1 = 4-7-8, 2 = 5-5, 3 = 3-3-3-3, 4 = 6-2-6, 5 = 6-2-6-6)
    if (selectedPattern === 0 || selectedPattern === 1 || selectedPattern === 2 || selectedPattern === 3 || selectedPattern === 4 || selectedPattern === 5) return;

    const pattern = patterns[selectedPattern].sequence;
    let currentStepIndex = 0;

    const runBreathingCycle = () => {
      const currentStep = pattern[currentStepIndex];
      setBreathPhase(currentStep.phase);
      setBreathCount(currentStep.duration);

      let count = currentStep.duration;
      const timer = setInterval(() => {
        count--;
        setBreathCount(count);
        
        if (count <= 0) {
          clearInterval(timer);
          currentStepIndex++;
          
          if (currentStepIndex >= pattern.length) {
            currentStepIndex = 0;
            setCycleCount(prev => prev + 1);
          }
          
          runBreathingCycle();
        }
      }, 1000);

      return timer;
    };

    const timer = runBreathingCycle();
    return () => clearInterval(timer);
  }, [isBreathing, selectedPattern]);

  const startBreathing = (index) => {
    setSelectedPattern(index);
    setIsBreathing(true);
    setCycleCount(0);
    
    // Play video for 4-4-4-4, 4-7-8, 5-5, and 3-3-3-3 breathing patterns
    if ((index === 0 || index === 1 || index === 2 || index === 3) && videoRef.current) {
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.play().catch(err => console.log('Error playing video:', err));
        }
      }, 100);
    }
  };

  const stopBreathing = () => {
    setIsBreathing(false);
    setSelectedPattern(null);
    setCycleCount(0);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <div className="relative w-full min-h-screen overflow-auto bg-gradient-to-br from-blue-400 via-purple-400 to-purple-600">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="fixed rounded-full bg-white opacity-40 pointer-events-none"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animation: `float ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`
          }}
        />
      ))}

      <div className="relative z-10 pb-24">
        <div className="pt-8 pb-6 px-6">
          <div className="flex items-center gap-4">
            <button 
              onClick={onBack}
              className="w-10 h-10 rounded-full bg-white bg-opacity-20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-opacity-30 transition-all">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-2xl font-bold text-white">Breathing Patterns</h1>
          </div>
        </div>

        <div className="mx-6 mb-4">
          <h2 className="text-white text-xl font-semibold">Select Pattern</h2>
        </div>

        <div className="mx-6 mb-6">
          <div className="grid grid-cols-2 gap-4">
            {patterns.map((pattern, idx) => (
              <button
                key={idx}
                onClick={() => startBreathing(idx)}
                className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-5 shadow-lg border-2 border-white border-opacity-30 hover:bg-opacity-30 transition-all text-left"
              >
                <div className="flex flex-col gap-2">
                  <div className="text-3xl mb-1">{pattern.icon}</div>
                  <h3 className="text-white text-base font-bold leading-tight">{pattern.title}</h3>
                  <p className="text-white text-xs opacity-90">{pattern.description}</p>
                  <p className="text-white text-xs opacity-75 italic">{pattern.detail}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 shadow-lg border border-white border-opacity-30">
            <div className="flex items-start gap-3">
              <div className="text-2xl">💡</div>
              <div>
                <h4 className="text-white font-semibold mb-2">Breathing Tips</h4>
                <ul className="text-white text-sm opacity-90 space-y-1">
                  <li>• Breathe through your nose when possible</li>
                  <li>• Focus on your breath, let thoughts pass</li>
                  <li>• Start with easier patterns first</li>
                  <li>• Practice daily for best results</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {isBreathing && selectedPattern !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 bg-black bg-opacity-50">
          <div className="w-screen h-screen bg-white bg-opacity-95 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden flex flex-col">
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-5 flex items-center justify-between flex-shrink-0">
              <div>
                <h3 className="text-white text-lg font-bold">{patterns[selectedPattern].title}</h3>
                <p className="text-white text-sm opacity-90">Cycle: {cycleCount}</p>
              </div>
              <button 
                onClick={stopBreathing}
                className="w-8 h-8 rounded-full bg-white bg-opacity-20 hover:bg-opacity-30 flex items-center justify-center transition-all"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            <div className="flex-1 p-4 flex flex-col items-center justify-center">
              {(selectedPattern === 0 || selectedPattern === 1 || selectedPattern === 2 || selectedPattern === 3 || selectedPattern === 4 || selectedPattern === 5) ? (
                // Show video for 4-4-4-4, 4-7-8, 5-5, 3-3-3-3, 2-2-4, and 6-2-6-2 breathing patterns
                <>
                  <video
                    ref={videoRef}
                    autoPlay
                    className="rounded-2xl shadow-lg mb-4"
                    style={{ 
                      width: '90vw',
                      height: '80vh',
                      objectFit: 'cover',
                      objectPosition: 'center',
                      backgroundColor: '#000',
                      maxWidth: '90vw',
                      maxHeight: '80vh'
                    }}
                    onError={(e) => console.error('Video error:', e)}
                    onEnded={() => {
                      console.log('Video ended, cycle count increment');
                      setCycleCount(prev => prev + 1);
                      // Restart the video
                      if (videoRef.current) {
                        videoRef.current.currentTime = 0;
                        videoRef.current.play().catch(err => console.log('Error restarting video:', err));
                      }
                    }}
                  >
                    <source src={
  selectedPattern === 0 ? boxBreathingVideo : 
  selectedPattern === 1 ? relaxingBreathVideo : 
  selectedPattern === 2 ? simpleBreathingVideo : 
  selectedPattern === 3 ? quickCalmVideo :
  selectedPattern === 4 ? deepBreathingVideo :  // 6-2-6-2 Deep Breathing
  selectedPattern === 5 ? gentleBreathingVideo :  // 2-2-4 Gentle Breathing
  boxBreathingVideo
} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                  <p className="text-gray-700 text-center mb-4 text-sm">
  Follow the video guide for proper {
    selectedPattern === 0 ? '4-4-4-4' : 
    selectedPattern === 1 ? '4-7-8' : 
    selectedPattern === 2 ? '5-5' : 
    selectedPattern === 3 ? '3-3-3-3' :
    selectedPattern === 4 ? '6-2-6-2' :  // 6-2-6-2 Deep Breathing
    selectedPattern === 5 ? '2-2-4' :     // 2-2-4 Gentle Breathing
    'breathing'
  } breathing technique
</p>
                </>
              ) : (
                // Show animated circle for other patterns
                <>
                  <div 
                    className="w-48 h-48 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center shadow-2xl mb-8 transition-transform duration-1000"
                    style={{
                      transform: breathPhase === 'inhale' ? 'scale(1.3)' : breathPhase === 'exhale' ? 'scale(0.7)' : 'scale(1)'
                    }}
                  >
                    <div className="text-center">
                      <div className="text-white text-6xl font-bold mb-2">{breathCount}</div>
                      <div className="text-white text-xl font-semibold uppercase">{breathPhase}</div>
                    </div>
                  </div>

                  <p className="text-gray-700 text-center mb-6">
                    {breathPhase === 'inhale' && 'Breathe in slowly through your nose'}
                    {breathPhase === 'hold' && 'Hold your breath gently'}
                    {breathPhase === 'exhale' && 'Breathe out slowly through your mouth'}
                  </p>
                </>
              )}

              <button 
                onClick={stopBreathing}
                className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all"
              >
                Stop Exercise
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-25px) translateX(15px);
          }
          50% {
            transform: translateY(-15px) translateX(-15px);
          }
          75% {
            transform: translateY(-35px) translateX(8px);
          }
        }
      `}</style>
    </div>
  );
}

// Sleep Stories Screen function
function SleepStoriesScreen({ onBack, logActivity }) {
  const [particles] = useState(
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 4 + 3,
      delay: Math.random() * 2
    }))
  );

  const [selectedOption, setSelectedOption] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const sleepOptions = [
    {
      title: 'A Night Without Cravings',
      audioSrc: nightWithoutCravings,
      image: nightImage,
      icon: (
        <svg width="64" height="64" viewBox="0 0 64 64" className="text-white">
          <path 
            d="M 34 22 C 30 24 28 28 28 32 C 28 36 30 40 34 42 A 8 8 0 0 1 34 22 Z" 
            fill="none"
            stroke="currentColor" 
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      )
    },
    {
      title: 'Quiet Hour',
      audioSrc: quietHour,
      image: hourImage,
      icon: (
        <svg width="64" height="64" viewBox="0 0 64 64" className="text-white">
          <path 
            d="M 26 20 L 38 20 L 32 32 L 38 44 L 26 44 L 32 32 Z" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <line x1="24" y1="20" x2="40" y2="20" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
          <line x1="24" y1="44" x2="40" y2="44" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
        </svg>
      )
    },
    {
      title: 'The Passing Wave',
      audioSrc: passingWave,
      image: waveImage,
      icon: (
        <svg width="64" height="64" viewBox="0 0 64 64" className="text-white">
          <path 
            d="M 20 28 Q 26 24 32 28 T 44 28" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2.5" 
            strokeLinecap="round"
          />
          <path 
            d="M 20 36 Q 26 32 32 36 T 44 36" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2.5" 
            strokeLinecap="round"
          />
        </svg>
      )
    },
    {
      title: 'The Safe Place',
      audioSrc: safePlace,
      image: safeImage,
      icon: (
        <svg width="64" height="64" viewBox="0 0 64 64" className="text-white">
          <path 
            d="M 32 20 L 24 24 L 24 32 Q 24 40 32 44 Q 40 40 40 32 L 40 24 Z" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path 
            d="M 28 32 L 30 34 L 36 28" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    },
    {
      title: 'Stronger Than The Moment',
      audioSrc: strongerThanMoment,
      image: strongerImage,
      icon: (
        <svg width="64" height="64" viewBox="0 0 64 64" className="text-white">
          <path 
            d="M 32 44 L 32 24 M 26 30 L 32 24 L 38 30" 
            stroke="currentColor" 
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line x1="24" y1="38" x2="40" y2="38" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
          <line x1="26" y1="42" x2="38" y2="42" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
      )
    },
    {
      title: 'Rest Without Resistance',
      audioSrc: restWithoutResistance,
      image: restImage,
      icon: (
        <svg width="64" height="64" viewBox="0 0 64 64" className="text-white">
          <circle cx="32" cy="32" r="12" fill="none" stroke="currentColor" strokeWidth="2.5"/>
          <path 
            d="M 32 20 L 32 32 M 32 32 L 24 42 M 32 32 L 40 42" 
            stroke="currentColor" 
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      )
    }
  ];

  const handleStart = () => {
  if (selectedOption !== null) {
    setIsPlaying(true);
    
    // Log the activity (sleep stories are typically 10-20 minutes, estimate 15)
    if (logActivity) {
      logActivity('sleep', `Listened to: ${sleepOptions[selectedOption].title}`, 'Moon', 15);
    }
      
      // Play audio after a short delay to ensure the modal is rendered
      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.play().catch(err => {
            console.log('Audio play failed:', err);
          });
        }
      }, 100);
    }
  };

  const stopPlaying = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
    setSelectedOption(null);
  };

  return (
    <div className="relative w-full min-h-screen overflow-auto bg-gradient-to-br from-blue-400 via-purple-400 to-purple-600">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="fixed rounded-full bg-white opacity-40 pointer-events-none"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animation: `float ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`
          }}
        />
      ))}

      <div className="relative z-10 pb-24 px-6">
        <div className="pt-8 pb-6">
          <div className="flex items-center gap-4">
            <button 
              onClick={onBack}
              className="w-10 h-10 rounded-full bg-white bg-opacity-20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-opacity-30 transition-all">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-2xl font-bold text-white">Sleep Stories</h1>
          </div>
        </div>

        <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-6 shadow-lg border border-white border-opacity-30">
          <div className="flex items-center justify-center gap-4 mb-8 pb-6 border-b border-white border-opacity-30">
            <Moon className="w-8 h-8 text-white" />
            <h2 className="text-white text-2xl font-bold">SLEEP STORIES</h2>
            <Music className="w-8 h-8 text-white" />
          </div>

          <div className="space-y-4 mb-6">
            {sleepOptions.map((option, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedOption(idx)}
                className={`w-full bg-white bg-opacity-15 backdrop-blur-sm rounded-2xl p-5 shadow-md border-2 transition-all hover:bg-opacity-25 ${
                  selectedOption === idx
                    ? 'border-white bg-opacity-30 scale-105'
                    : 'border-white border-opacity-30'
                }`}
              >
                <div className="flex items-center gap-4">
  <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
    <img 
      src={option.image} 
      alt={option.title}
      className="w-full h-full object-cover"
    />
  </div>
  <h3 className="text-white text-xl font-semibold">{option.title}</h3>
</div>
              </button>
            ))}
          </div>

          <button 
            onClick={handleStart}
            className={`w-full bg-white bg-opacity-30 backdrop-blur-sm rounded-full p-5 shadow-lg border-2 border-white border-opacity-40 transition-all ${
              selectedOption !== null ? 'hover:bg-opacity-40' : 'opacity-50 cursor-not-allowed'
            }`}
          >
            <span className="text-white text-xl font-bold">Start</span>
          </button>
        </div>

        <div className="mt-6 bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 shadow-lg border border-white border-opacity-30">
          <div className="flex items-start gap-3">
            <div className="text-2xl">💤</div>
            <div>
              <h4 className="text-white font-semibold mb-2">Better Sleep Tips</h4>
              <ul className="text-white text-sm opacity-90 space-y-1">
                <li>• Use this 30 minutes before bedtime</li>
                <li>• Dim the lights in your room</li>
                <li>• Put your phone on silent mode</li>
                <li>• Focus on the sounds and relax</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

{isPlaying && selectedOption !== null && (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black bg-opacity-70">
    <audio 
      ref={audioRef}
      src={sleepOptions[selectedOption].audioSrc}
      loop
    />
    <div className="w-full max-w-md bg-gradient-to-br from-indigo-900 via-purple-900 to-blue-900 rounded-3xl shadow-2xl overflow-hidden border-2 border-white border-opacity-20">
      <div className="bg-black bg-opacity-30 p-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Moon className="w-6 h-6 text-white" />
          <div>
            <h3 className="text-white text-lg font-bold">Now Playing</h3>
            <p className="text-white text-sm opacity-80">Drift into peaceful sleep</p>
          </div>
        </div>
        <button 
          onClick={stopPlaying}
          className="w-8 h-8 rounded-full bg-white bg-opacity-20 hover:bg-opacity-30 flex items-center justify-center transition-all"
        >
          <X className="w-5 h-5 text-white" />
        </button>
      </div>

      <div className="p-8 text-center">
        <div className="w-32 h-32 mx-auto mb-6 rounded-full flex items-center justify-center backdrop-blur-sm border-4 border-white border-opacity-30 overflow-hidden">
          <img 
            src={sleepOptions[selectedOption].image} 
            alt={sleepOptions[selectedOption].title}
            className="w-full h-full object-cover"
          />
        </div>

        <h2 className="text-white text-2xl font-bold mb-2">{sleepOptions[selectedOption].title}</h2>
        <p className="text-white text-sm opacity-80 mb-8">Let the soothing sounds guide you to sleep</p>

        {/* FIXED: Static stars instead of animated ones */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <span className="text-yellow-300 text-xl">⭐</span>
          <span className="text-yellow-300 text-2xl">⭐</span>
          <span className="text-yellow-300 text-xl">⭐</span>
          <span className="text-yellow-300 text-2xl">⭐</span>
          <span className="text-yellow-300 text-xl">⭐</span>
        </div>

        {/* Animated visualizer bars */}
        <div className="flex items-center justify-center gap-1 mb-8 h-12">
          <div className="w-2 bg-gradient-to-t from-blue-400 to-purple-400 rounded-full opacity-70 animate-wave1"></div>
          <div className="w-2 bg-gradient-to-t from-blue-400 to-purple-400 rounded-full opacity-80 animate-wave2"></div>
          <div className="w-2 bg-gradient-to-t from-blue-400 to-purple-400 rounded-full opacity-90 animate-wave3"></div>
          <div className="w-2 bg-gradient-to-t from-blue-400 to-purple-400 rounded-full opacity-100 animate-wave4"></div>
          <div className="w-2 bg-gradient-to-t from-blue-400 to-purple-400 rounded-full opacity-90 animate-wave5"></div>
          <div className="w-2 bg-gradient-to-t from-blue-400 to-purple-400 rounded-full opacity-80 animate-wave6"></div>
          <div className="w-2 bg-gradient-to-t from-blue-400 to-purple-400 rounded-full opacity-70 animate-wave7"></div>
        </div>
        <button 
          onClick={stopPlaying}
          className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg transition-all"
        >
          Stop & Return
        </button>
      </div>
    </div>
  </div>
)}

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-25px) translateX(15px);
          }
          50% {
            transform: translateY(-15px) translateX(-15px);
          }
          75% {
            transform: translateY(-35px) translateX(8px);
          }
        }
        
        @keyframes wave1 {
          0%, 100% { height: 20px; }
          50% { height: 32px; }
        }
        
        @keyframes wave2 {
          0%, 100% { height: 32px; }
          50% { height: 44px; }
        }
        
        @keyframes wave3 {
          0%, 100% { height: 40px; }
          50% { height: 48px; }
        }
        
        @keyframes wave4 {
          0%, 100% { height: 48px; }
          50% { height: 40px; }
        }
        
        @keyframes wave5 {
          0%, 100% { height: 40px; }
          50% { height: 48px; }
        }
        
        @keyframes wave6 {
          0%, 100% { height: 32px; }
          50% { height: 44px; }
        }
        
        @keyframes wave7 {
          0%, 100% { height: 20px; }
          50% { height: 32px; }
        }
        
        .animate-wave1 {
          animation: wave1 0.8s ease-in-out infinite;
        }
        
        .animate-wave2 {
          animation: wave2 0.8s ease-in-out infinite;
          animation-delay: 0.1s;
        }
        
        .animate-wave3 {
          animation: wave3 0.8s ease-in-out infinite;
          animation-delay: 0.2s;
        }
        
        .animate-wave4 {
          animation: wave4 0.8s ease-in-out infinite;
          animation-delay: 0.3s;
        }
        
        .animate-wave5 {
          animation: wave5 0.8s ease-in-out infinite;
          animation-delay: 0.4s;
        }
        
        .animate-wave6 {
          animation: wave6 0.8s ease-in-out infinite;
          animation-delay: 0.5s;
        }
        
        .animate-wave7 {
          animation: wave7 0.8s ease-in-out infinite;
          animation-delay: 0.6s;
        }
      `}</style>
    </div>
  );
}

// 5-4-3-2-1 Grounding Screen function
function GroundingScreen({ onBack, logActivity }) {
  const [particles] = useState(
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 4 + 3,
      delay: Math.random() * 2
    }))
  );

  const [currentStep, setCurrentStep] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [userInputs, setUserInputs] = useState({
    see: [],
    touch: [],
    hear: [],
    smell: [],
    taste: []
  });
  const [currentInput, setCurrentInput] = useState('');
  const [breathingPhase, setBreathingPhase] = useState('inhale');
  const [breathingCount, setBreathingCount] = useState(4);
  const [showBreathing, setShowBreathing] = useState(false);
  const [celebrationParticles, setCelebrationParticles] = useState([]);
  const [pulseScale, setPulseScale] = useState(1);

  const steps = [
    {
      number: 5,
      sense: 'see',
      title: '5 Things You Can See',
      instruction: 'Look around and name 5 things you can see right now',
      icon: '👁️',
      color: 'from-blue-400 to-blue-600',
      bgColor: 'bg-blue-500',
      examples: ['A lamp', 'Your phone', 'A chair', 'A plant', 'A window'],
      prompt: 'Take a moment to really look around you...',
      interactionText: 'Focus your eyes on each object'
    },
    {
      number: 4,
      sense: 'touch',
      title: '4 Things You Can Touch',
      instruction: 'Notice 4 things you can physically feel or touch',
      icon: '✋',
      color: 'from-purple-400 to-purple-600',
      bgColor: 'bg-purple-500',
      examples: ['The floor beneath your feet', 'Your clothing', 'A table surface', 'Your hair'],
      prompt: 'Feel the textures around you...',
      interactionText: 'Touch and feel each surface'
    },
    {
      number: 3,
      sense: 'hear',
      title: '3 Things You Can Hear',
      instruction: 'Listen carefully and identify 3 sounds around you',
      icon: '👂',
      color: 'from-green-400 to-green-600',
      bgColor: 'bg-green-500',
      examples: ['Birds chirping', 'Traffic sounds', 'Your breathing', 'A clock ticking'],
      prompt: 'Close your eyes and listen...',
      interactionText: 'Pay attention to distant and near sounds'
    },
    {
      number: 2,
      sense: 'smell',
      title: '2 Things You Can Smell',
      instruction: 'Notice 2 scents or smells in your environment',
      icon: '👃',
      color: 'from-yellow-400 to-yellow-600',
      bgColor: 'bg-yellow-500',
      examples: ['Fresh air', 'Coffee', 'Perfume', 'Food cooking'],
      prompt: 'Take a deep breath and notice...',
      interactionText: 'Breathe deeply through your nose'
    },
    {
      number: 1,
      sense: 'taste',
      title: '1 Thing You Can Taste',
      instruction: 'Focus on 1 taste in your mouth right now',
      icon: '👅',
      color: 'from-red-400 to-red-600',
      bgColor: 'bg-red-500',
      examples: ['Mint from toothpaste', 'Water', 'Food you ate', 'Just your mouth'],
      prompt: 'Pay attention to your mouth...',
      interactionText: 'Notice any subtle flavors'
    }
  ];

  // Breathing animation effect
  useEffect(() => {
    if (!showBreathing) return;
    
    const breathingCycle = () => {
      setBreathingPhase('inhale');
      setBreathingCount(4);
      let count = 4;
      const inhaleInterval = setInterval(() => {
        count--;
        setBreathingCount(count);
        if (count === 0) {
          clearInterval(inhaleInterval);
          setBreathingPhase('hold');
          setBreathingCount(4);
          let holdCount = 4;
          const holdInterval = setInterval(() => {
            holdCount--;
            setBreathingCount(holdCount);
            if (holdCount === 0) {
              clearInterval(holdInterval);
              setBreathingPhase('exhale');
              setBreathingCount(4);
              let exhaleCount = 4;
              const exhaleInterval = setInterval(() => {
                exhaleCount--;
                setBreathingCount(exhaleCount);
                if (exhaleCount === 0) {
                  clearInterval(exhaleInterval);
                }
              }, 1000);
            }
          }, 1000);
        }
      }, 1000);
    };

    breathingCycle();
    const cycleInterval = setInterval(breathingCycle, 12000);

    return () => clearInterval(cycleInterval);
  }, [showBreathing]);

  // Pulse animation for icon
  useEffect(() => {
    if (!isActive) return;
    
    const pulseInterval = setInterval(() => {
      setPulseScale(1.1);
      setTimeout(() => setPulseScale(1), 300);
    }, 2000);

    return () => clearInterval(pulseInterval);
  }, [isActive]);

  const handleAddInput = () => {
    if (!currentInput.trim()) return;
    
    const step = steps[currentStep];
    const newInputs = { ...userInputs };
    
    if (newInputs[step.sense].length < step.number) {
      newInputs[step.sense] = [...newInputs[step.sense], currentInput.trim()];
      setUserInputs(newInputs);
      setCurrentInput('');
      
      if (newInputs[step.sense].length === step.number) {
        triggerCelebration();
        
        setTimeout(() => {
          if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
            setShowBreathing(true);
            setTimeout(() => setShowBreathing(false), 5000);
          }
        }, 1500);
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddInput();
    }
  };

  const startExercise = () => {
    setIsActive(true);
    setCurrentStep(0);
    setUserInputs({
      see: [],
      touch: [],
      hear: [],
      smell: [],
      taste: []
    });
    setShowBreathing(true);
    setTimeout(() => setShowBreathing(false), 5000);
  };

  const triggerCelebration = () => {
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 100,
      y: 50 + Math.random() * 20,
      rotation: Math.random() * 360,
      scale: Math.random() * 0.5 + 0.5,
      emoji: ['✨', '⭐', '🌟', '💫', '🎉'][Math.floor(Math.random() * 5)]
    }));
    setCelebrationParticles(newParticles);
    setTimeout(() => setCelebrationParticles([]), 2000);
  };

  const resetExercise = () => {
    setIsActive(false);
    setCurrentStep(0);
    setUserInputs({
      see: [],
      touch: [],
      hear: [],
      smell: [],
      taste: []
    });
    setCurrentInput('');
  };

  const isComplete = currentStep === steps.length - 1 && 
                     userInputs[steps[currentStep].sense].length === steps[currentStep].number;

  return (
    <div className="relative w-full min-h-screen overflow-auto bg-gradient-to-br from-blue-400 via-purple-400 to-purple-600">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="fixed rounded-full bg-white opacity-40 pointer-events-none"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animation: `float ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`
          }}
        />
      ))}

      {celebrationParticles.map(particle => (
        <div
          key={particle.id}
          className="fixed pointer-events-none text-2xl"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            transform: `rotate(${particle.rotation}deg) scale(${particle.scale})`,
            animation: 'celebrationFloat 2s ease-out forwards'
          }}
        >
          {particle.emoji}
        </div>
      ))}

      <div className="relative z-10 pb-24">
        <div className="pt-8 pb-6 px-6">
          <div className="flex items-center gap-4">
            <button 
              onClick={onBack}
              className="w-10 h-10 rounded-full bg-white bg-opacity-20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-opacity-30 transition-all">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-white">5-4-3-2-1 Grounding</h1>
              <p className="text-white text-sm opacity-90">A mindfulness exercise to calm anxiety</p>
            </div>
          </div>
        </div>

        {!isActive ? (
          <>
            <div className="mx-6 mb-6">
              <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-6 shadow-lg border border-white border-opacity-30">
                <div className="text-center mb-6">
                  <div className="text-6xl mb-4">🧘‍♀️</div>
                  <h2 className="text-white text-2xl font-bold mb-3">What is 5-4-3-2-1 Grounding?</h2>
                  <p className="text-white opacity-90 leading-relaxed">
                    This is a powerful mindfulness technique that uses your five senses to bring you back to the present moment. 
                    It's especially helpful when you feel anxious, stressed, or overwhelmed.
                  </p>
                </div>
              </div>
            </div>

            <div className="mx-6 mb-6">
              <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-6 shadow-lg border border-white border-opacity-30">
                <h3 className="text-white text-xl font-bold mb-4">How It Works:</h3>
                <div className="space-y-4">
                  {steps.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center flex-shrink-0 text-2xl`}>
                        {step.icon}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-white font-bold mb-1">{step.title}</h4>
                        <p className="text-white text-sm opacity-90">{step.instruction}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mx-6 mb-6">
              <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-5 shadow-lg border border-white border-opacity-30">
                <div className="flex items-start gap-3">
                  <div className="text-2xl">✨</div>
                  <div>
                    <h4 className="text-white font-semibold mb-2">Benefits:</h4>
                    <ul className="text-white text-sm opacity-90 space-y-1">
                      <li>• Reduces anxiety and panic attacks</li>
                      <li>• Brings you back to the present moment</li>
                      <li>• Interrupts negative thought patterns</li>
                      <li>• Can be done anywhere, anytime</li>
                      <li>• Takes only 5-10 minutes</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="mx-6 mb-6">
              <button 
                onClick={startExercise}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 rounded-full p-5 shadow-xl border-2 border-white border-opacity-40 hover:shadow-2xl transition-all transform hover:scale-105 active:scale-95"
              >
                <span className="text-white text-xl font-bold">Start Exercise</span>
              </button>
            </div>
          </>
        ) : (
          <>
            {showBreathing && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
                <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-8 mx-6 text-center">
                  <h3 className="text-white text-2xl font-bold mb-4">Take a Calming Breath</h3>
                  <div className="flex flex-col items-center gap-4">
                    <div 
                      className={`w-32 h-32 rounded-full bg-white bg-opacity-30 flex items-center justify-center transition-all duration-1000 ${
                        breathingPhase === 'inhale' ? 'scale-150' : 
                        breathingPhase === 'hold' ? 'scale-150' : 
                        'scale-100'
                      }`}
                    >
                      <span className="text-white text-4xl font-bold">{breathingCount}</span>
                    </div>
                    <p className="text-white text-xl font-semibold">
                      {breathingPhase === 'inhale' ? 'Breathe In...' : 
                       breathingPhase === 'hold' ? 'Hold...' : 
                       'Breathe Out...'}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="mx-6 mb-6">
              <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-white border-opacity-30">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-white text-sm font-semibold">Progress</span>
                  <span className="text-white text-sm font-semibold">
                    Step {currentStep + 1} of {steps.length}
                  </span>
                </div>
                <div className="w-full bg-white bg-opacity-20 rounded-full h-3 overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-green-400 to-emerald-500 transition-all duration-500"
                    style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="mx-6 mb-6">
              <div className={`bg-gradient-to-br ${steps[currentStep].color} rounded-3xl p-6 shadow-2xl border-2 border-white border-opacity-40`}>
                <div className="text-center mb-6">
                  <div 
                    className="text-6xl mb-4 inline-block transition-transform duration-300"
                    style={{ transform: `scale(${pulseScale})` }}
                  >
                    {steps[currentStep].icon}
                  </div>
                  <h2 className="text-white text-3xl font-bold mb-2">{steps[currentStep].title}</h2>
                  <p className="text-white text-lg opacity-95 mb-2">{steps[currentStep].instruction}</p>
                  <p className="text-white text-sm opacity-80 italic">{steps[currentStep].prompt}</p>
                  
                  <div className="mt-4 bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-3">
                    <p className="text-white text-sm font-medium">{steps[currentStep].interactionText}</p>
                  </div>
                  
                  <div className="flex justify-center gap-2 mt-4">
                    {Array.from({ length: steps[currentStep].number }).map((_, idx) => (
                      <div 
                        key={idx}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${
                          idx < userInputs[steps[currentStep].sense].length 
                            ? 'bg-white scale-110' 
                            : 'bg-white bg-opacity-30'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  {userInputs[steps[currentStep].sense].map((item, idx) => (
                    <div 
                      key={idx}
                      className="flex items-center gap-3 bg-white bg-opacity-30 backdrop-blur-sm rounded-xl p-3 animate-slideIn hover:bg-opacity-40 transition-all transform hover:scale-105"
                    >
                      <div className="w-8 h-8 rounded-full bg-white bg-opacity-40 flex items-center justify-center animate-bounce-once">
                        <span className="text-white font-bold">{idx + 1}</span>
                      </div>
                      <span className="text-white font-medium flex-1">{item}</span>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white animate-check">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                        <polyline points="22 4 12 14.01 9 11.01"/>
                      </svg>
                    </div>
                  ))}
                  
                  {Array.from({ 
                    length: steps[currentStep].number - userInputs[steps[currentStep].sense].length 
                  }).map((_, idx) => (
                    <div 
                      key={`empty-${idx}`}
                      className="flex items-center gap-3 bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-3 border-2 border-white border-opacity-20 border-dashed animate-pulse-slow"
                    >
                      <div className="w-8 h-8 rounded-full bg-white bg-opacity-20 flex items-center justify-center">
                        <span className="text-white font-bold opacity-50">
                          {userInputs[steps[currentStep].sense].length + idx + 1}
                        </span>
                      </div>
                      <span className="text-white opacity-50 flex-1 text-sm">Waiting for your input...</span>
                    </div>
                  ))}
                </div>

                {userInputs[steps[currentStep].sense].length < steps[currentStep].number && (
                  <div className="space-y-4">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={currentInput}
                        onChange={(e) => setCurrentInput(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder={`Type something you can ${steps[currentStep].sense}...`}
                        className="flex-1 px-4 py-3 rounded-full bg-white bg-opacity-30 backdrop-blur-sm border-2 border-white border-opacity-40 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:border-opacity-100 focus:bg-opacity-40 transition-all transform focus:scale-105"
                        autoFocus
                      />
                      <button 
                        onClick={handleAddInput}
                        disabled={!currentInput.trim()}
                        className={`w-12 h-12 rounded-full flex items-center justify-center transition-all transform hover:scale-110 active:scale-95 ${
                          currentInput.trim() 
                            ? 'bg-white bg-opacity-40 hover:bg-opacity-50' 
                            : 'bg-white bg-opacity-20 cursor-not-allowed'
                        }`}
                      >
                        <ChevronRight className="w-6 h-6 text-white" />
                      </button>
                    </div>

                    <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-4">
                      <p className="text-white text-sm font-semibold mb-2 opacity-90">💡 Need inspiration? Try these:</p>
                      <div className="flex flex-wrap gap-2">
                        {steps[currentStep].examples.map((example, idx) => (
                          <button
                            key={idx}
                            onClick={() => setCurrentInput(example)}
                            className="bg-white bg-opacity-20 hover:bg-opacity-40 px-3 py-1 rounded-full text-white text-xs transition-all transform hover:scale-110 active:scale-95 border border-white border-opacity-30"
                          >
                            {example}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {isComplete && (
              <div className="mx-6 mb-6 animate-slideIn">
                <div className="bg-gradient-to-br from-green-400 to-emerald-600 rounded-3xl p-6 shadow-2xl border-2 border-white border-opacity-40 text-center">
                  <div className="text-7xl mb-4 animate-bounce-slow">🎉</div>
                  <h3 className="text-white text-3xl font-bold mb-3">Amazing Work!</h3>
                  <p className="text-white opacity-95 mb-4 leading-relaxed text-lg">
                    You've completed the 5-4-3-2-1 grounding exercise.
                  </p>
                  <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-4 mb-6">
                    <p className="text-white text-sm font-medium mb-2">Take a moment to notice:</p>
                    <ul className="text-white text-sm space-y-1 text-left">
                      <li>• How does your body feel now?</li>
                      <li>• Has your breathing slowed down?</li>
                      <li>• Do you feel more present?</li>
                      <li>• Is your mind calmer?</li>
                    </ul>
                  </div>
                  <div className="flex gap-3">
                    <button 
                      onClick={resetExercise}
                      className="flex-1 bg-white bg-opacity-30 hover:bg-opacity-40 text-white px-6 py-4 rounded-full font-semibold transition-all transform hover:scale-105 active:scale-95"
                    >
                      Practice Again
                    </button>
                    <button 
  onClick={() => {
    if (logActivity) {
      logActivity('grounding', 'Completed 5-4-3-2-1 Grounding Exercise', 'Sparkles', 5);
    }
    onBack();
  }}
  className="flex-1 bg-white text-green-600 px-6 py-4 rounded-full font-semibold transition-all transform hover:scale-105 active:scale-95 shadow-lg"
>
  Finish
</button>
                  </div>
                </div>
              </div>
            )}

            <div className="mx-6 mb-6">
              <button 
                onClick={resetExercise}
                className="w-full bg-white bg-opacity-20 backdrop-blur-md rounded-full p-4 shadow-lg border border-white border-opacity-30 hover:bg-opacity-30 transition-all transform hover:scale-105 active:scale-95"
              >
                <span className="text-white text-lg font-semibold">Exit Exercise</span>
              </button>
            </div>
          </>
        )}
      </div>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-25px) translateX(15px);
          }
          50% {
            transform: translateY(-15px) translateX(-15px);
          }
          75% {
            transform: translateY(-35px) translateX(8px);
          }
        }
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes celebrationFloat {
          0% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translateY(-200px) scale(1.5) rotate(360deg);
          }
        }
        @keyframes bounce-once {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        @keyframes check {
          0% {
            transform: scale(0);
            opacity: 0;
          }
          50% {
            transform: scale(1.2);
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.4;
          }
          50% {
            opacity: 0.6;
          }
        }
        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        .animate-slideIn {
          animation: slideIn 0.5s ease-out;
        }
        .animate-bounce-once {
          animation: bounce-once 0.6s ease-out;
        }
        .animate-check {
          animation: check 0.5s ease-out;
        }
        .animate-pulse-slow {
          animation: pulse-slow 2s ease-in-out infinite;
        }
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

// ActivityPage function 
function ActivityPage({ onBack, activityData, userName }) {
  const [particles] = useState(
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 4 + 3,
      delay: Math.random() * 2
    }))
  );

  // Debug: Log when activities change
  React.useEffect(() => {
    if (activityData && activityData.recentActivities) {
      console.log('[ActivityPage] Received updated activities:');
      console.log('  Count:', activityData.recentActivities.length);
      console.log('  First item:', activityData.recentActivities[0]);
      console.log('  Full array:', activityData.recentActivities);
    }
  }, [activityData?.recentActivities]);

  // Get data from props with fallback values
  const { 
    streak = 0, 
    weeklyData = {}, 
    recentActivities = [], 
    moodLog = [] 
  } = activityData || {};

  // Process weekly data for the chart using useMemo for reactivity
  const chartData = React.useMemo(() => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const today = new Date();
    const last7Days = [];
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const dayName = days[date.getDay()];
      
      // weeklyData now contains total minutes spent per day
      // 120 minutes (2 hours) = 100% bar height
      const minutesSpent = (weeklyData && weeklyData[dateStr]) || 0;
      
      last7Days.push({
        day: dayName,
        value: Math.min((minutesSpent / 120) * 100, 100),
        completed: minutesSpent > 0,
        minutes: minutesSpent
      });
    }
    
    return last7Days;
  }, [weeklyData]);
  
  // Show message if no activities yet
  const hasActivities = recentActivities.length > 0;
  const hasMoodLogs = moodLog.length > 0;

  return (
    <div className="relative w-full min-h-screen overflow-auto bg-gradient-to-br from-blue-400 via-purple-400 to-purple-600">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="fixed rounded-full bg-white opacity-40 pointer-events-none"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animation: `float ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`
          }}
        />
      ))}

      <div className="relative z-10 pb-24">
        <div className="pt-8 pb-6 px-6">
          <div className="flex items-center gap-4">
            <button 
              onClick={onBack}
              className="w-10 h-10 rounded-full bg-white bg-opacity-20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-opacity-30 transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-2xl font-bold text-white">Activity</h1>
          </div>
        </div>

        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-5 shadow-lg border border-white border-opacity-30">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-white bg-opacity-30 flex items-center justify-center">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </div>
              <div className="flex-1">
  <h3 className="text-white text-lg font-semibold">{userName}</h3>
                <div className="flex items-center gap-2 mt-1">
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-orange-400">
    <path d="M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8L12 2Z"/>
  </svg>
  <span className="text-white font-bold">Streak: {activityData.streak} {activityData.streak === 1 ? 'day' : 'days'}</span>
</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-5 shadow-lg border border-white border-opacity-30">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-6 h-6 text-white" />
              <h3 className="text-white text-lg font-semibold">Weekly Summary</h3>
            </div>

            {/* Chart display */}
            <div className="bg-white bg-opacity-10 rounded-2xl p-4">
              <div className="flex items-end justify-between gap-2 h-40">
                {chartData.map((data, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full flex items-end justify-center h-32">
                      <div 
                        className="w-full bg-gradient-to-t from-blue-500 to-purple-500 rounded-t-lg relative transition-all hover:opacity-80"
                        style={{ height: `${data.value}%` }}
                      >
                        {data.completed && (
                          <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          </div>
                        )}
                      </div>
                    </div>
                    <span className="text-white text-xs font-medium">{data.day}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-5 shadow-lg border border-white border-opacity-30">
            <h3 className="text-white text-lg font-semibold mb-4 flex items-center gap-2">
              <div className="w-6 h-6 rounded-full border-2 border-white"></div>
              Recent Activity
            </h3>
            
            {recentActivities && recentActivities.length > 0 ? (
              <div className="space-y-4">
                {(() => {
                  console.log('[ActivityPage] About to render activities, count:', recentActivities.length);
                  // Group activities by date
                  const grouped = {};
                  const today = new Date().toISOString().split('T')[0];
                  const yesterday = new Date(new Date().setDate(new Date().getDate() - 1)).toISOString().split('T')[0];

                  recentActivities.forEach(activity => {
                    const actDate = activity.date || today;
                    if (!grouped[actDate]) {
                      grouped[actDate] = [];
                    }
                    grouped[actDate].push(activity);
                  });

                  // Get sorted dates (most recent first)
                  const sortedDates = Object.keys(grouped).sort().reverse();
                  
                  console.log('[ActivityPage Render] Grouped activities:', {
                    totalActivities: recentActivities.length,
                    groupedDates: sortedDates,
                    groups: grouped
                  });

                  return sortedDates.map((date, dateIdx) => (
                    <div key={date}>
                      <div className="text-white text-xs font-semibold mb-2 opacity-70">
                        {(() => {
                          if (date === today) return 'Today';
                          if (date === yesterday) return 'Yesterday';
                          // Parse YYYY-MM-DD format safely
                          const [year, month, day] = date.split('-');
                          const dateObj = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
                          return dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                        })()}
                      </div>
                      <div className="space-y-2">
                        {grouped[date].map((activity, idx) => (
                          <div 
                            key={activity.timestamp || `${date}-${idx}`}
                            className="flex items-center gap-3 p-3 bg-white bg-opacity-10 rounded-xl hover:bg-opacity-20 transition-all"
                          >
                            {activity.icon === 'User' && (
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white flex-shrink-0">
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                                <circle cx="12" cy="7" r="4"/>
                              </svg>
                            )}
                            {activity.icon === 'Gamepad' && <Gamepad2 className="w-6 h-6 text-white flex-shrink-0" />}
                            {activity.icon === 'Meditation' && (
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white flex-shrink-0">
                                <circle cx="12" cy="12" r="10"/>
                                <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
                              </svg>
                            )}
                            {activity.icon === 'Message' && <MessageCircle className="w-6 h-6 text-white flex-shrink-0" />}
                            {activity.icon === 'Music' && (
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white flex-shrink-0">
                                <path d="M9 18V5l12-2v13"/>
                                <circle cx="6" cy="18" r="3"/>
                                <circle cx="18" cy="16" r="3"/>
                              </svg>
                            )}
                            {activity.icon === 'VR Experience' && (
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white flex-shrink-0">
                                <rect x="2" y="7" width="20" height="10" rx="2"/>
                                <path d="M6 7V5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v2"/>
                                <circle cx="9" cy="12" r="1.5"/>
                                <circle cx="15" cy="12" r="1.5"/>
                              </svg>
                            )}
                            {activity.icon === 'Wind' && (
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white flex-shrink-0">
                                <path d="M9 18c-3.3 0-6-2.686-6-6s2.7-6 6-6"/>
                                <path d="M9 12c1.657 0 3-1.343 3-3s-1.343-3-3-3"/>
                              </svg>
                            )}
                            {activity.icon === 'Moon' && (
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white flex-shrink-0">
                                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                              </svg>
                            )}
                            {activity.icon === 'Sparkles' && (
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white flex-shrink-0">
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                              </svg>
                            )}
                            {activity.icon === 'Video' && (
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white flex-shrink-0">
                                <polygon points="23 7 16 12 23 17 23 7"/>
                                <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
                              </svg>
                            )}
                            {!['User', 'Gamepad', 'Meditation', 'Message', 'Music', 'VR Experience', 'Wind', 'Moon', 'Sparkles', 'Video'].includes(activity.icon) && (
                              <div className="text-white flex-shrink-0">⚡</div>
                            )}
                            <div className="flex-1">
                              <p className="text-white text-sm">{activity.text}</p>
                              <div className="flex gap-2 items-center">
                                <p className="text-white text-xs opacity-60">{activity.time}</p>
                                {activity.duration && (
                                  <p className="text-white text-xs opacity-60">• {activity.duration} min</p>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ));
                })()}
              </div>
            ) : (
              <div className="text-center py-8 text-white">
                {console.log('[ActivityPage] Showing "No activities" message. recentActivities:', recentActivities)}
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mx-auto mb-3 opacity-50">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 6v6l4 2"/>
                </svg>
                <p className="opacity-70">No activities yet. Start using the app to track your progress!</p>
              </div>
            )}
          </div>
        </div>

        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-5 shadow-lg border border-white border-opacity-30">
            <h3 className="text-white text-lg font-semibold mb-4 flex items-center gap-2">
              <div className="w-6 h-6 rounded-full border-2 border-white"></div>
              Mood Log
            </h3>
            
            <div className="space-y-3">
              {moodLog.slice(0, 7).map((entry, idx) => (
                <div 
                  key={idx}
                  className="flex items-center gap-3 p-3 bg-white bg-opacity-10 rounded-xl"
                >
                  <div className="w-10 h-10 rounded-full bg-white bg-opacity-20 flex items-center justify-center text-2xl">
                    {entry.emoji}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full border-2 border-white flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                      <span className="text-white text-sm font-semibold">{entry.day}:</span>
                      <span className="text-white text-sm flex items-center gap-1">
                        <span className="text-lg">{entry.emoji}</span>
                        {entry.mood}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-6 mb-6">
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-5 shadow-lg border border-white border-opacity-30">
            <div className="flex items-start gap-3">
              <div className="text-3xl">🎯</div>
              <div>
                <h4 className="text-white font-bold mb-1">Keep Going!</h4>
                <p className="text-white text-sm opacity-95">You're building healthy habits. Every day counts toward a drug-free life!</p>
              </div>
            </div>
          </div>
        </div>
        {/* SOS removed from Activity screen (moved to Emergency screen only) */}
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-25px) translateX(15px);
          }
          50% {
            transform: translateY(-15px) translateX(-15px);
          }
          75% {
            transform: translateY(-35px) translateX(8px);
          }
        }
      `}</style>
    </div>
  );
}

// Drug Awareness Screen with Categories
function DrugAwarenessScreen({ onBack, setCurrentScreen }) {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const categories = [
    {
      id: 'general-awareness',
      title: 'General Drug Awareness',
      icon: '🚫',
      description: 'Understanding drug addiction and basic facts'
    },
    {
      id: 'mental-health',
      title: 'Mental Health',
      icon: '🧠',
      description: 'Impact on mood, emotions, and psychological well-being'
    },
    {
      id: 'physical-health',
      title: 'Physical Health',
      icon: '❤️',
      description: 'Effects on body systems and overall health'
    },
    {
      id: 'social-impact',
      title: 'Social Impact',
      icon: '👥',
      description: 'Relationships, work, and community effects'
    },
    {
      id: 'addiction-brain',
      title: 'Addiction & Brain',
      icon: '🧠',
      description: 'How drugs affect brain chemistry and function'
    },
    {
      id: 'recovery-prevention',
      title: 'Recovery & Prevention',
      icon: '🌱',
      description: 'Strategies for recovery and preventing addiction'
    },
    {
      id: 'tech-awareness',
      title: 'Tech & Awareness',
      icon: '📱',
      description: 'Digital tools and technology for awareness'
    }
  ];

  if (selectedCategory) {
    return (
      <DrugAwarenessDetail 
        category={selectedCategory} 
        onBack={() => setSelectedCategory(null)}
      />
    );
  }

  return (
    <div className="relative w-full min-h-screen overflow-auto bg-gradient-to-br from-blue-400 via-purple-400 to-purple-600">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-gradient-to-br from-blue-400 via-purple-400 to-purple-600 shadow-lg">
        <div className="px-6 py-4 flex items-center justify-between">
          <button 
            onClick={onBack}
            className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-full transition-all"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
          </button>
          <h2 className="text-white text-xl font-bold">Drug Awareness</h2>
          <div className="w-6"></div>
        </div>
      </div>

      {/* Categories */}
      <div className="px-6 py-8 pb-20 relative z-10">
        <div className="space-y-4">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className="w-full bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 text-left border border-white border-opacity-30 hover:bg-opacity-30 transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-4">
                <div className="text-3xl">{category.icon}</div>
                <div>
                  <h3 className="text-white font-semibold text-lg">{category.title}</h3>
                  <p className="text-white text-xs opacity-80">{category.description}</p>
                </div>
              </div>
              <svg 
                width="24" 
                height="24" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2"
                className="text-white opacity-60 group-hover:opacity-100 transition-opacity"
              >
                <path d="M9 6l6 6-6 6"/>
              </svg>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// Drug Awareness Detail Screen
function DrugAwarenessDetail({ category, onBack }) {
  const [particles] = useState(
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 4 + 3,
      delay: Math.random() * 2
    }))
  );

  const categoryContent = {
    'general-awareness': {
      title: '🚫 General Drug Awareness Facts',
      facts: [
        'Drug addiction is a disease, not a choice.',
        'It changes how the brain works and makes quitting difficult without support.',
        'Most people try drugs for the first time due to peer pressure or curiosity.',
        'Drugs affect the brain\'s reward system, making the person depend on substances to feel normal or happy.',
        'Addiction can happen faster in teenagers and young adults because their brains are still developing.',
        'Not everyone who uses drugs becomes addicted, but the risk increases with repeated use.'
      ]
    },
    'mental-health': {
      title: '🧠 Mental Health Facts',
      facts: [
        'Drug use increases the risk of anxiety, depression, and mood disorders.',
        'Long-term drug use weakens memory, concentration, and decision-making.',
        'People using drugs are more likely to experience emotional instability and anger issues.',
        'Stress and untreated mental health problems often lead people toward substance use.'
      ]
    },
    'physical-health': {
      title: '❤️ Physical Health Facts',
      facts: [
        'Drugs can damage vital organs like the brain, liver, lungs, and heart.',
        'Injecting drugs increases the risk of infections such as HIV and hepatitis.',
        'Overdose can happen even with a small amount, especially when mixed with alcohol or other drugs.',
        'Drug use weakens the immune system, making the body prone to illness.'
      ]
    },
    'social-impact': {
      title: '👥 Social & Life Impact Facts',
      facts: [
        'Addiction often affects relationships, studies, work, and finances.',
        'People with addiction may withdraw from family and friends.',
        'Academic performance usually declines with regular drug use.',
        'Drug use increases the risk of accidents, violence, and legal problems.'
      ]
    },
    'addiction-brain': {
      title: '🧠 Addiction & Brain',
      facts: [
        'Drugs change the brain\'s chemistry and disturb normal brain functioning.',
        'Addiction mainly affects the brain\'s reward system, creating strong cravings.',
        'Repeated drug use reduces self-control and weakens the ability to resist urges.',
        'The brain starts depending on drugs to release dopamine, the "feel-good" chemical.',
        'Teenage brains are more vulnerable because brain development continues until the mid-20s.'
      ]
    },
    'recovery-prevention': {
      title: '🌱 Recovery & Prevention Facts',
      facts: [
        'Recovery is possible with proper treatment and support.',
        'Meditation and breathing exercises help reduce cravings and relapse risk.',
        'Family support greatly improves recovery success.',
        'Early intervention prevents addiction from becoming severe.',
        'Healthy coping skills reduce the need for substances.'
      ]
    },
    'tech-awareness': {
      title: '📱 Tech & Awareness Facts',
      facts: [
        'Digital tools can help users manage stress and resist cravings.',
        'VR experiences improve understanding of consequences through simulation.',
        'Regular relaxation reduces the urge to seek harmful coping methods.',
        'Mental health apps provide accessible support and monitoring.',
        'Technology connects people to professional help and support communities.'
      ]
    }
  };

  const content = categoryContent[category];

  return (
    <div className="relative w-full min-h-screen overflow-auto bg-gradient-to-br from-blue-400 via-purple-400 to-purple-600">
      {/* Floating Particles */}
      {particles.map(particle => (
        <div
          key={particle.id}
          className="fixed rounded-full bg-white opacity-40 pointer-events-none"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animation: `float ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`
          }}
        />
      ))}

      <div className="relative z-10 pb-24">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-gradient-to-br from-blue-400 via-purple-400 to-purple-600 shadow-lg">
          <div className="px-6 py-4 flex items-center justify-between">
            <button 
              onClick={onBack}
              className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-full transition-all"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
            </button>
            <h2 className="text-white text-xl font-bold">{content.title}</h2>
            <div className="w-6"></div>
          </div>
        </div>

        {/* Content */}
        <div className="px-6 py-6">
          <div className="space-y-4">
            {content.facts.map((fact, index) => (
              <div
                key={index}
                className="bg-white bg-opacity-25 backdrop-blur-md rounded-3xl p-6 border-2 border-white border-opacity-40 shadow-lg hover:bg-opacity-30 transition-all"
              >
                <p className="text-white text-base leading-relaxed font-medium">
                  {fact}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-25px) translateX(15px);
          }
          50% {
            transform: translateY(-15px) translateX(-15px);
          }
          75% {
            transform: translateY(-35px) translateX(8px);
          }
        }
      `}</style>
    </div>
  );
}

// Drug Awareness Quiz Component
function DrugAwarenessQuiz({ onBack, logActivity }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  const questions = [
    {
      question: "Which organ is most affected by long-term drug use?",
      options: [
        "Heart",
        "Brain",
        "Liver",
        "All of the above"
      ],
      correct: 3
    },
    {
      question: "What is drug addiction primarily characterized by?",
      options: [
        "Occasional drug use",
        "Compulsive drug seeking and use despite harmful consequences",
        "Using drugs only on weekends",
        "Trying different drugs once"
      ],
      correct: 1
    },
    {
      question: "Which of the following is a sign of addiction?",
      options: [
        "Using drugs responsibly",
        "Loss of control over substance use",
        "Using drugs with friends",
        "Trying drugs for fun"
      ],
      correct: 1
    },
    {
      question: "What happens to the brain during addiction?",
      options: [
        "The brain remains unchanged",
        "The reward system is affected, affecting motivation and decision-making",
        "Only the eyes are affected",
        "The brain gets stronger"
      ],
      correct: 1
    },
    {
      question: "Is it possible to quit drugs anytime?",
      options: [
        "Yes, always easy",
        "No, it's impossible",
        "No, withdrawal symptoms and psychological dependence make it difficult",
        "Only if you have money"
      ],
      correct: 2
    },
    {
      question: "What is the first step in recovery?",
      options: [
        "Ignore the problem",
        "Use more drugs",
        "Talk to a healthcare professional or counselor",
        "Hide the addiction"
      ],
      correct: 2
    },
    {
      question: "Are some drugs safe for recreational use?",
      options: [
        "Yes, all drugs are safe if used occasionally",
        "Only prescription drugs are safe",
        "No, any drug use carries risks including dependency and overdose",
        "Yes, as long as friends are using it"
      ],
      correct: 2
    },
    {
      question: "What role does family support play in recovery?",
      options: [
        "It has no effect",
        "It makes recovery worse",
        "Family and community support is crucial for recovery",
        "Only professional help matters"
      ],
      correct: 2
    },
    {
      question: "What is withdrawal?",
      options: [
        "Taking a break from work",
        "Physical and psychological symptoms when stopping drug use",
        "A type of drug",
        "Leaving social media"
      ],
      correct: 1
    },
    {
      question: "Can addiction be treated successfully?",
      options: [
        "No, addiction is permanent",
        "Only with surgery",
        "Yes, treatment works and people do recover with proper support",
        "Only rich people can recover"
      ],
      correct: 2
    }
  ];

  const handleNext = () => {
    if (selectedAnswer !== null) {
      if (selectedAnswer === questions[currentQuestion].correct) {
        setScore(score + 1);
      }

      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
      } else {
        setShowResults(true);
        logActivity?.('Quiz Completed', 'drug-awareness-quiz', score + (selectedAnswer === questions[currentQuestion].correct ? 1 : 0));
      }
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResults(false);
    setSelectedAnswer(null);
  };

  if (showResults) {
    const finalScore = score + (selectedAnswer === questions[currentQuestion - 1]?.correct ? 0 : 0);
    const percentage = Math.round((finalScore / questions.length) * 100);
    return (
      <div className="relative w-full min-h-screen overflow-auto bg-gradient-to-br from-blue-400 via-purple-400 to-purple-600 flex flex-col">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-gradient-to-br from-blue-400 via-purple-400 to-purple-600 shadow-lg px-6 py-4">
          <div className="flex items-center gap-2">
            <button 
              onClick={onBack}
              className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-full transition-all"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
            </button>
            <h2 className="text-white text-xl font-bold">Quiz Results</h2>
          </div>
        </div>

        {/* Results */}
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-8">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-8 border border-white border-opacity-30 max-w-md w-full text-center">
            <div className="text-6xl font-bold text-white mb-4">{percentage}%</div>
            <p className="text-white text-xl font-semibold mb-2">
              {percentage >= 80 && "Excellent! You're well informed about drugs!"}
              {percentage >= 60 && percentage < 80 && "Good job! You have solid knowledge."}
              {percentage >= 40 && percentage < 60 && "Not bad! Keep learning more."}
              {percentage < 40 && "Keep learning! Education is important."}
            </p>
            <p className="text-white text-sm opacity-90 mb-6">
              You got {finalScore} out of {questions.length} questions correct
            </p>

            {percentage < 60 && (
              <div className="bg-white bg-opacity-10 rounded-xl p-4 mb-6">
                <p className="text-white text-sm opacity-90">
                  💡 Tip: Review the Drug Awareness section to learn more about these topics.
                </p>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={handleRestart}
                className="flex-1 bg-white text-purple-600 font-semibold py-3 rounded-xl hover:bg-opacity-90 transition-all"
              >
                Retake Quiz
              </button>
              <button
                onClick={onBack}
                className="flex-1 bg-white bg-opacity-20 text-white font-semibold py-3 rounded-xl hover:bg-opacity-30 transition-all border border-white border-opacity-30"
              >
                Back
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full min-h-screen overflow-auto bg-gradient-to-br from-blue-400 via-purple-400 to-purple-600 flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-gradient-to-br from-blue-400 via-purple-400 to-purple-600 shadow-lg px-6 py-6">
        <h2 className="text-white text-2xl font-bold text-center mb-4">Drug Awareness Quiz</h2>
        <div className="flex items-center justify-center gap-3">
          <div className="flex-1 h-px bg-white opacity-40"></div>
          <p className="text-white text-sm font-medium">Question {currentQuestion + 1} of {questions.length}</p>
          <div className="flex-1 h-px bg-white opacity-40"></div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 py-8 pb-24 overflow-y-auto flex flex-col">
        {/* Question */}
        <div className="mb-8">
          <h3 className="text-white text-xl font-bold leading-relaxed text-center">
            {questions[currentQuestion].question}
          </h3>
        </div>

        {/* Options */}
        <div className="space-y-4 flex-1">
          {questions[currentQuestion].options.map((option, index) => (
            <button
              key={index}
              onClick={() => setSelectedAnswer(index)}
              className={`w-full rounded-xl p-4 text-left transition-all border-2 flex items-center gap-4 ${
                selectedAnswer === index
                  ? 'bg-white bg-opacity-30 border-white'
                  : 'bg-white bg-opacity-10 border-white border-opacity-30 hover:bg-opacity-20'
              }`}
            >
              <div className={`w-6 h-6 rounded-full border-2 flex-shrink-0 transition-all ${
                selectedAnswer === index
                  ? 'border-white bg-white'
                  : 'border-white border-opacity-60'
              }`}>
                {selectedAnswer === index && (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                  </div>
                )}
              </div>
              <span className="text-white font-medium">{option}</span>
            </button>
          ))}
        </div>

        {/* Next Button */}
        <div className="mt-8 flex gap-3">
          <button
            onClick={() => {
              setCurrentQuestion(Math.max(0, currentQuestion - 1));
              setSelectedAnswer(null);
            }}
            disabled={currentQuestion === 0}
            className={`flex-1 rounded-xl py-4 font-bold text-lg transition-all ${
              currentQuestion === 0
                ? 'bg-white bg-opacity-10 text-white opacity-50 cursor-not-allowed border-2 border-white border-opacity-30'
                : 'bg-white bg-opacity-20 text-white border-2 border-white hover:bg-opacity-30'
            }`}
          >
            Back
          </button>
          <button
            onClick={handleNext}
            disabled={selectedAnswer === null}
            className={`flex-1 rounded-xl py-4 font-bold text-lg transition-all border-2 ${
              selectedAnswer === null
                ? 'bg-white bg-opacity-10 text-white opacity-50 cursor-not-allowed border-white border-opacity-30'
                : 'bg-white text-purple-600 border-white hover:bg-opacity-90'
            }`}
          >
            {currentQuestion === questions.length - 1 ? 'Finish' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
}

// VideoPlayerPage function 

function VideoPlayerPage({ onBack, videoSource = addictionVideo, videoTitle = 'How Addiction Starts', videoDescription = 'Understanding the beginning is the first step to prevention' }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null); 
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const iframeRef = useRef(null);
  const [iframeError, setIframeError] = useState(false);

  // Extract YouTube video ID from URL
  const getYouTubeVideoId = (url) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match&&match[2].length==11) ? match[2] : null;
  };

  const isYouTube = videoSource?.includes('youtube.com') || videoSource?.includes('youtu.be');
  const youtubeId = isYouTube ? getYouTubeVideoId(videoSource) : null;
  const youtubeUrl = isYouTube ? `https://www.youtube.com/watch?v=${youtubeId}` : null;

  const togglePlay = () => {
    if (videoRef.current && !isYouTube) {
      if (isPlaying) {
        videoRef.current.pause();

      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  const openYouTubeDirectly = () => {
    window.open(youtubeUrl, '_blank');
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-black flex flex-col">
      <div className="bg-gradient-to-b from-black to-transparent absolute top-0 left-0 right-0 z-10 p-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-white hover:bg-white hover:bg-opacity-20 px-4 py-2 rounded-lg transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center p-0 sm:p-4">
        <div
          className="relative w-full bg-black rounded-lg overflow-hidden shadow-2xl"
          style={{
            aspectRatio: '16/9',
            maxWidth: '100vw',
            maxHeight: '100vh',
            height: 'auto',
            minHeight: '220px',
            margin: 0,
            padding: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {isYouTube && youtubeId ? (
            iframeError ? (
              // Fallback: Show error and button to open on YouTube
              <div className="w-full h-full flex flex-col items-center justify-center bg-gray-900">
                <div className="text-center space-y-4">
                  <div className="text-6xl">▶️</div>
                  <h3 className="text-white text-xl font-bold">Video Unavailable to Embed</h3>
                  <p className="text-gray-300 text-sm">This video can be viewed on YouTube directly</p>
                  <button
                    onClick={openYouTubeDirectly}
                    className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-lg transition-all"
                  >
                    Watch on YouTube
                  </button>
                </div>
              </div>
            ) : (
              // YouTube Embed
              <iframe
                ref={iframeRef}
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1`}
                title={videoTitle}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
                onError={() => setIframeError(true)}
              ></iframe>
            )
          ) : (
            // Local Video Player
            <>
              <video
                ref={videoRef}
                className="object-cover"
                style={{
                  width: '100%',
                  height: '100%',
                  maxWidth: '100vw',
                  maxHeight: '100vh',
                  background: 'black',
                  display: 'block',
                  borderRadius: '12px',
                  aspectRatio: '16/9',
                }}
                onClick={togglePlay}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                controls
                autoPlay
                playsInline
              >
                <source src={videoSource || addictionVideo} type="video/mp4" />
                Your browser does not support the video tag.
              </video>

              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                <div className="flex items-center justify-between">
                  <button
                    onClick={togglePlay}
                    className="bg-white bg-opacity-20 hover:bg-opacity-30 p-3 rounded-full transition-all backdrop-blur-sm"
                  >
                    {isPlaying ? (
                      <Pause className="w-6 h-6 text-white" />
                    ) : (
                      <Play className="w-6 h-6 text-white fill-white" />
                    )}
                  </button>

                  <button
                    onClick={toggleFullscreen}
                    className="bg-white bg-opacity-20 hover:bg-opacity-30 p-3 rounded-full transition-all backdrop-blur-sm"
                  >
                    <Maximize className="w-6 h-6 text-white" />
                  </button>
                </div>
              </div>

              {!isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40">
                  <button
                    onClick={togglePlay}
                    className="w-20 h-20 rounded-full bg-white bg-opacity-30 flex items-center justify-center backdrop-blur-sm hover:bg-opacity-40 transition-all"
                  >
                    <Play className="w-10 h-10 text-white fill-white ml-1" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <div className="bg-gradient-to-t from-black to-transparent p-6">
        <h2 className="text-white text-2xl font-bold mb-2">{videoTitle}</h2>

        <p className="text-gray-300 text-sm">{videoDescription}</p>
      </div>
    </div>
  );
}

  // Login/Signup Screen
function LoginSignupScreen({ onBack, onLogin }) {
  const [userType, setUserType] = useState('user'); // 'user' or 'parent'
  const [authMode, setAuthMode] = useState('initial'); // 'initial', 'login', 'signup'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [childEmail, setChildEmail] = useState(''); // For parent login

  const [particles] = useState(
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 4 + 3,
      delay: Math.random() * 2
    }))
  );

  const handleLogin = async () => {
    if (!email || !password) {
      alert('Please enter email and password');
      return;
    }

    try {
      const res = await signInWithEmailAndPassword(auth, email, password);
      const user = res.user;
      const display = user.displayName || (user.email ? user.email.split('@')[0] : '');
      
      // Store parent/user type in storage
      const loginData = {
        isLoggedIn: true,
        userName: display,
        userEmail: user.email || email,
        userType: userType,
        childEmail: childEmail || null
      };
      
      onLogin(display, user.email || email, userType, childEmail);
      try {
        await safeStorageSet('mindaware-login-state', JSON.stringify(loginData));
      } catch (e) { /* ignore */ }
      alert(`${userType === 'parent' ? 'Parent' : 'User'} login successful!`);
    } catch (err) {
      console.error('Login error:', err);
      alert(err.message || 'Login failed');
    }
  };

  const handleSignup = async () => {
    if (!(email && password && password === confirmPassword && name)) {
      if (password !== confirmPassword) {
        alert('Passwords do not match');
      } else {
        alert('Please fill all fields');
      }
      return;
    }

    try {
      const res = await createUserWithEmailAndPassword(auth, email, password);
      const user = res.user;
      try { await updateProfile(user, { displayName: name }); } catch (e) { /* ignore */ }
      try {
        const userData = {
          activityData,
          userType: userType,
          childEmail: childEmail || null,
          createdAt: new Date().toISOString()
        };
        await setDoc(doc(db, 'users', user.uid), userData);
      } catch (e) {
        console.error('Error initializing user doc:', e);
      }
      
      const signupData = {
        isLoggedIn: true,
        userName: name,
        userEmail: email,
        userType: userType,
        childEmail: childEmail || null
      };
      
      onLogin(name, email, userType, childEmail);
      try { await safeStorageSet('mindaware-login-state', JSON.stringify(signupData)); } catch (e) { /* ignore */ }
      alert(`${userType === 'parent' ? 'Parent' : 'User'} account created successfully!`);
    } catch (err) {
      console.error('Signup error:', err);
      alert(err.message || 'Signup failed');
    }
  };

  // Initial landing screen with new card layout
  if (authMode === 'initial') {
    return (
      <div className="relative w-full min-h-screen overflow-auto bg-gradient-to-br from-blue-400 via-purple-400 to-purple-600">
        {particles.map(particle => (
          <div
            key={particle.id}
            className="fixed rounded-full bg-white opacity-40 pointer-events-none"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animation: `float ${particle.duration}s ease-in-out infinite`,
              animationDelay: `${particle.delay}s`
            }}
          />
        ))}

        <div className="relative z-10 pb-24 px-6">
          {/* Header */}
          <div className="pt-12 pb-8 text-center">
            <div className="relative mb-4 inline-block">
              <svg
                width="80"
                height="80"
                viewBox="0 0 120 120"
                className="mx-auto"
              >
                <path
                  d="M60 20 C40 20, 25 30, 25 45 C25 50, 27 55, 30 58 C28 62, 27 66, 27 70 C27 80, 35 88, 45 90 C45 95, 50 100, 60 100 C70 100, 75 95, 75 90 C85 88, 93 80, 93 70 C93 66, 92 62, 90 58 C93 55, 95 50, 95 45 C95 30, 80 20, 60 20 Z M35 48 C35 48, 38 52, 42 52 M50 35 C50 35, 52 40, 48 43 M70 35 C70 35, 68 40, 72 43 M85 48 C85 48, 82 52, 78 52 M40 65 C40 65, 45 68, 45 72 M75 65 C75 65, 70 68, 70 72 M55 80 C55 80, 60 82, 65 80"
                  fill="none"
                  stroke="white"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity={0.9}
                />
              </svg>
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">MindAware</h1>
            <p className="text-white text-sm opacity-90 italic">"Your Inner Voice. Your Safe Space."</p>
          </div>

          {/* Login Cards */}
          <div className="flex justify-center mb-8">
            <div className="grid grid-cols-2 gap-3 w-500">
              {/* User Card */}
              <button
              onClick={() => {
                setUserType('user');
                setAuthMode('login');
                setEmail('');
                setPassword('');
                setChildEmail('');
              }}
              className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-4 shadow-lg border-2 border-white border-opacity-40 hover:bg-opacity-30 transition-all transform hover:scale-105 active:scale-95"
            >
              <div className="flex flex-col items-center gap-2">
                <div className="text-3xl">👤</div>
                <h3 className="text-white text-base font-bold">User</h3>
                <p className="text-white text-xs opacity-90 text-center">Learn · Relax · Grow</p>
                <button className="mt-1 bg-white bg-opacity-30 backdrop-blur-sm px-5 py-1.5 rounded-full text-white text-xs font-semibold hover:bg-opacity-40 transition-all">
                  LOGIN
                </button>
              </div>
            </button>

            {/* Parent Card */}
            <button
              onClick={() => {
                setUserType('parent');
                setAuthMode('login');
                setEmail('');
                setPassword('');
                setChildEmail('');
              }}
              className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-4 shadow-lg border-2 border-white border-opacity-40 hover:bg-opacity-30 transition-all transform hover:scale-105 active:scale-95"
            >
              <div className="flex flex-col items-center gap-2">
                <div className="text-3xl">👨‍👩‍👧</div>
                <h3 className="text-white text-base font-bold">Parent</h3>
                <p className="text-white text-xs opacity-90 text-center">Support · Guide</p>
                <button className="mt-1 bg-white bg-opacity-30 backdrop-blur-sm px-5 py-1.5 rounded-full text-white text-xs font-semibold hover:bg-opacity-40 transition-all">
                  LOGIN
                </button>
              </div>
            </button>
            </div>
          </div>

          {/* Register Section */}
          <div className="text-center mb-8">
            <p className="text-white text-sm">
              New here? Register → 
              <button
                onClick={() => {
                  setUserType('user');
                  setAuthMode('signup');
                  setName('');
                  setEmail('');
                  setPassword('');
                  setConfirmPassword('');
                  setChildEmail('');
                }}
                className="text-blue-300 font-bold hover:text-blue-200 transition-all ml-1"
              >
                User
              </button>
              {' | '}
              <button
                onClick={() => {
                  setUserType('parent');
                  setAuthMode('signup');
                  setName('');
                  setEmail('');
                  setPassword('');
                  setConfirmPassword('');
                  setChildEmail('');
                }}
                className="text-blue-300 font-bold hover:text-blue-200 transition-all"
              >
                Parent
              </button>
            </p>
          </div>

          {/* Footer */}
          <div className="text-center text-white text-xs opacity-80">
            <p>🔒 Secure · Private · Supportive</p>
          </div>
        </div>

        <style jsx>{`
          @keyframes float {
            0%, 100% {
              transform: translateY(0) translateX(0);
            }
            25% {
              transform: translateY(-20px) translateX(10px);
            }
            50% {
              transform: translateY(-10px) translateX(-10px);
            }
            75% {
              transform: translateY(-30px) translateX(5px);
            }
          }
        `}</style>
      </div>
    );
  }

  // Login/Signup form screens
  return (
    <div className="relative w-full min-h-screen overflow-auto bg-gradient-to-br from-blue-400 via-purple-400 to-purple-600">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="fixed rounded-full bg-white opacity-40 pointer-events-none"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animation: `float ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`
          }}
        />
      ))}

      <div className="relative z-10 pb-24">
        <div className="pt-8 pb-6 px-6">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setAuthMode('initial')}
              className="w-10 h-10 rounded-full bg-white bg-opacity-20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-opacity-30 transition-all">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-2xl font-bold text-white">{authMode === 'login' ? 'Login' : 'Sign Up'}</h1>
          </div>
        </div>

        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-8 shadow-lg border border-white border-opacity-30">
            
            {/* User Sign Up - Name field */}
            {userType === 'user' && authMode === 'signup' && (
              <div className="mb-5">
                <label className="text-white text-sm font-semibold mb-2 block">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full bg-white bg-opacity-30 backdrop-blur-sm border-b-2 border-white border-opacity-50 px-4 py-3 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:border-opacity-100 transition-all rounded-t-lg"
                />
              </div>
            )}

            {/* Parent Sign Up - Name field */}
            {userType === 'parent' && authMode === 'signup' && (
              <div className="mb-5">
                <label className="text-white text-sm font-semibold mb-2 block">Your Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full bg-white bg-opacity-30 backdrop-blur-sm border-b-2 border-white border-opacity-50 px-4 py-3 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:border-opacity-100 transition-all rounded-t-lg"
                />
              </div>
            )}

            <div className="mb-5">
              <label className="text-white text-sm font-semibold mb-2 block">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full bg-white bg-opacity-30 backdrop-blur-sm border-b-2 border-white border-opacity-50 px-4 py-3 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:border-opacity-100 transition-all rounded-t-lg"
              />
            </div>

            {/* Parent Login - Child Email field */}
            {userType === 'parent' && authMode === 'login' && (
              <div className="mb-5">
                <label className="text-white text-sm font-semibold mb-2 block">Child's Email (Optional)</label>
                <input
                  type="email"
                  value={childEmail}
                  onChange={(e) => setChildEmail(e.target.value)}
                  placeholder="Enter your child's email to monitor"
                  className="w-full bg-white bg-opacity-30 backdrop-blur-sm border-b-2 border-white border-opacity-50 px-4 py-3 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:border-opacity-100 transition-all rounded-t-lg"
                />
              </div>
            )}

            {/* Parent Sign Up - Child Email field */}
            {userType === 'parent' && authMode === 'signup' && (
              <div className="mb-5">
                <label className="text-white text-sm font-semibold mb-2 block">Child's Email (Optional)</label>
                <input
                  type="email"
                  value={childEmail}
                  onChange={(e) => setChildEmail(e.target.value)}
                  placeholder="Enter your child's email"
                  className="w-full bg-white bg-opacity-30 backdrop-blur-sm border-b-2 border-white border-opacity-50 px-4 py-3 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:border-opacity-100 transition-all rounded-t-lg"
                />
              </div>
            )}

            <div className="mb-5">
              <label className="text-white text-sm font-semibold mb-2 block">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full bg-white bg-opacity-30 backdrop-blur-sm border-b-2 border-white border-opacity-50 px-4 py-3 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:border-opacity-100 transition-all rounded-t-lg"
              />
            </div>

            {authMode === 'signup' && (
              <div className="mb-5">
                <label className="text-white text-sm font-semibold mb-2 block">Confirm Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  className="w-full bg-white bg-opacity-30 backdrop-blur-sm border-b-2 border-white border-opacity-50 px-4 py-3 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:border-opacity-100 transition-all rounded-t-lg"
                />
              </div>
            )}

            <button 
              onClick={authMode === 'login' ? handleLogin : handleSignup}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full p-4 mb-4 shadow-xl border-2 border-white border-opacity-40 hover:shadow-2xl transition-all"
            >
              <span className="text-white text-lg font-semibold">{authMode === 'login' ? 'Login' : 'Sign Up'}</span>
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-25px) translateX(15px);
          }
          50% {
            transform: translateY(-15px) translateX(-15px);
          }
          75% {
            transform: translateY(-35px) translateX(8px);
          }
        }
      `}</style>
    </div>
  );
}

// Settings Screen 
function SettingsScreen({ onBack, userName, userEmail, userType = 'user', childEmail = null, onLogout, onNavigate }) {
  const [particles] = useState(
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 4 + 3,
      delay: Math.random() * 2
    }))
  );

  return (
    <div className="relative w-full min-h-screen overflow-auto bg-gradient-to-br from-blue-400 via-purple-400 to-purple-600">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="fixed rounded-full bg-white opacity-40 pointer-events-none"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animation: `float ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`
          }}
        />
      ))}

      <div className="relative z-10 pb-24">
        <div className="pt-8 pb-6 px-6">
          <div className="flex items-center gap-4">
            <button 
              onClick={onBack}
              className="w-10 h-10 rounded-full bg-white bg-opacity-20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-opacity-30 transition-all">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-2xl font-bold text-white">Settings</h1>
          </div>
        </div>

        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-6 shadow-lg border border-white border-opacity-30">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-16 h-16 rounded-full bg-white bg-opacity-30 flex items-center justify-center">
                <User className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-white text-xl font-bold">{userName}</h3>
                <p className="text-white text-sm opacity-90">{userEmail}</p>
                <p className="text-white text-xs opacity-75 mt-1">Account Type: <span className="font-semibold">{userType === 'parent' ? 'Parent' : 'User'}</span></p>
                {userType === 'parent' && childEmail && (
                  <p className="text-white text-xs opacity-75 mt-1">Monitoring: <span className="font-semibold">{childEmail}</span></p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mx-6 mb-4">
          <h3 className="text-white text-sm font-semibold mb-3 opacity-80">Account Settings</h3>
        </div>
         
        <div className="mx-6 mb-6 space-y-3">
          <button 
  onClick={() => onNavigate('password')}  // Change this line
  className="w-full bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-white border-opacity-30 hover:bg-opacity-30 transition-all flex items-center justify-between"
>
  <span className="text-white font-semibold">Password</span>
  <ChevronRight className="w-5 h-5 text-white" />
</button>
          
          <button 
  onClick={() => onNavigate('notifications')}  // Change this line
  className="w-full bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-white border-opacity-30 hover:bg-opacity-30 transition-all flex items-center justify-between"
>
  <span className="text-white font-semibold">Notifications</span>
  <ChevronRight className="w-5 h-5 text-white" />
</button>
        </div>

        <div className="mx-6 mb-4">
          <h3 className="text-white text-sm font-semibold mb-3 opacity-80">Privacy</h3>
        </div>

        <div className="mx-6 mb-6">
          <button 
  onClick={() => onNavigate('dataSharing')} 
  className="w-full bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-white border-opacity-30 hover:bg-opacity-30 transition-all flex items-center justify-between"
>
  <span className="text-white font-semibold">Data Sharing</span>
  <ChevronRight className="w-5 h-5 text-white" />
</button>
        </div>

        <div className="mx-6 mb-4">
  <h3 className="text-white text-sm font-semibold mb-3 opacity-80">Help</h3>
</div>

<div className="mx-6 mb-6">
  <button 
    onClick={() => onNavigate('contact')}
    className="w-full bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-white border-opacity-30 hover:bg-opacity-30 transition-all flex items-center justify-between"
  >
    <span className="text-white font-semibold">Contact Us</span>
    <ChevronRight className="w-5 h-5 text-white" />
  </button>
</div>

        <div className="mx-6 mb-6">
          <button 
            onClick={onLogout}
            className="w-full bg-white bg-opacity-20 backdrop-blur-md rounded-full p-4 shadow-lg border border-white border-opacity-30 hover:bg-opacity-30 transition-all"
          >
            <span className="text-white text-lg font-semibold">Log Out</span>
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-25px) translateX(15px);
          }
          50% {
            transform: translateY(-15px) translateX(-15px);
          }
          75% {
            transform: translateY(-35px) translateX(8px);
          }
        }
      `}</style>
    </div>
  );
}

// Notifications Screen function
function NotificationsScreen({ onBack }) {
  const [particles] = useState(
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 4 + 3,
      delay: Math.random() * 2
    }))
  );

  const [notificationSettings, setNotificationSettings] = useState({
    masterToggle: false,
    dailyReminder: false,
    moodCheck: false,
    motivationalQuotes: false,
    breathingReminder: false,
    chatbotSuggestions: false,
    weeklyProgress: false,
    emergencyAlerts: false,
    communityUpdates: false
  });

  const [dailyReminderTime, setDailyReminderTime] = useState('09:00');
  const [moodCheckTime, setMoodCheckTime] = useState('20:00');
  const [breathingFrequency, setBreathingFrequency] = useState('4'); // hours
  const [notificationPermissionStatus, setNotificationPermissionStatus] = useState('default');

  // Load settings from localStorage and check notification permission on mount
  useEffect(() => {
    // Check notification permission status
    if ('Notification' in window) {
      setNotificationPermissionStatus(Notification.permission);
    }

    // Load saved settings from localStorage
    const savedSettings = localStorage.getItem('mindaware_notification_settings');
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings);
        setNotificationSettings(prev => ({ ...prev, ...parsed }));
      } catch (error) {
        console.error('Error loading notification settings:', error);
      }
    }

    const savedTimes = localStorage.getItem('mindaware_notification_times');
    if (savedTimes) {
      try {
        const parsed = JSON.parse(savedTimes);
        if (parsed.dailyReminderTime) setDailyReminderTime(parsed.dailyReminderTime);
        if (parsed.moodCheckTime) setMoodCheckTime(parsed.moodCheckTime);
        if (parsed.breathingFrequency) setBreathingFrequency(parsed.breathingFrequency);
      } catch (error) {
        console.error('Error loading notification times:', error);
      }
    }
  }, []);

  // Save settings to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('mindaware_notification_settings', JSON.stringify(notificationSettings));
  }, [notificationSettings]);

  // Save times to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('mindaware_notification_times', JSON.stringify({
      dailyReminderTime,
      moodCheckTime,
      breathingFrequency
    }));
  }, [dailyReminderTime, moodCheckTime, breathingFrequency]);

  // Handle notification permission and toggle
  const handleRequestPermission = async () => {
    const hasPermission = await requestNotificationPermission();
    if ('Notification' in window) {
      setNotificationPermissionStatus(window.Notification.permission);
    }
    return hasPermission;
  };

  const handleToggle = async (key) => {
    // If enabling master toggle, request notification permission
    if (key === 'masterToggle' && !notificationSettings.masterToggle) {
      const hasPermission = await handleRequestPermission();
      if (!hasPermission) {
        console.warn('Notification permission not granted');
        return;
      }
      // Send a test notification when enabled
      sendNotification('MindAware Notifications', {
        body: 'Notifications are now enabled!',
        tag: 'mindaware-welcome'
      });
    }

    // If enabling a specific notification, ensure master toggle is enabled and permission exists
    if (key !== 'masterToggle' && !notificationSettings[key]) {
      if (!notificationSettings.masterToggle) {
        console.warn('Master toggle is off, cannot enable individual notifications');
        return;
      }
      
      if (window.Notification?.permission !== 'granted') {
        const hasPermission = await handleRequestPermission();
        if (!hasPermission) {
          console.warn('Notification permission not granted');
          return;
        }
      }

      // Send a confirmation notification
      sendPredefinedNotification(key);
    }

    setNotificationSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const notificationCategories = [
    {
      title: 'Essential Notifications',
      items: [
        {
          key: 'dailyReminder',
          title: 'Daily Check-in Reminder',
          description: 'Reminds you to log your mood and progress',
          icon: '📅',
          hasTimePicker: true,
          timeValue: dailyReminderTime,
          setTime: setDailyReminderTime
        },
        {
          key: 'emergencyAlerts',
          title: 'Emergency Support Alerts',
          description: 'Important safety and support notifications',
          icon: '🚨',
          recommended: true
        }
      ]
    },
    {
      title: 'Wellness Reminders',
      items: [
        {
          key: 'moodCheck',
          title: 'Evening Mood Check',
          description: 'Check in with your feelings before bed',
          icon: '🌙',
          hasTimePicker: true,
          timeValue: moodCheckTime,
          setTime: setMoodCheckTime
        },
        {
          key: 'breathingReminder',
          title: 'Breathing Exercise Reminder',
          description: 'Periodic reminders to practice breathing',
          icon: '🧘',
          hasFrequency: true,
          frequencyValue: breathingFrequency,
          setFrequency: setBreathingFrequency
        },
        {
          key: 'motivationalQuotes',
          title: 'Daily Motivation',
          description: 'Inspirational quotes to keep you strong',
          icon: '✨'
        }
      ]
    },
    {
      title: 'Activity & Progress',
      items: [
        {
          key: 'weeklyProgress',
          title: 'Weekly Progress Summary',
          description: 'See your achievements every week',
          icon: '📊'
        },
        {
          key: 'chatbotSuggestions',
          title: 'Support Suggestions',
          description: 'When chatbot thinks you might need help',
          icon: '💬'
        }
      ]
    },
    {
      title: 'Community & Updates',
      items: [
        {
          key: 'communityUpdates',
          title: 'Community Stories',
          description: 'Success stories from other users (anonymous)',
          icon: '🌟'
        }
      ]
    }
  ];

  return (
    <div className="relative w-full min-h-screen overflow-auto bg-gradient-to-br from-blue-400 via-purple-400 to-purple-600">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="fixed rounded-full bg-white opacity-40 pointer-events-none"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animation: `float ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`
          }}
        />
      ))}

      <div className="relative z-10 pb-24">
        {/* Header */}
        <div className="pt-8 pb-6 px-6">
          <div className="flex items-center gap-4">
            <button 
              onClick={onBack}
              className="w-10 h-10 rounded-full bg-white bg-opacity-20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-opacity-30 transition-all">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-white">Notifications</h1>
              <p className="text-white text-sm opacity-90">Manage your alerts & reminders</p>
            </div>
          </div>
        </div>

        {/* Master Toggle */}
        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-5 shadow-lg border border-white border-opacity-30">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="text-3xl">🔔</div>
                <div>
                  <h3 className="text-white text-lg font-bold">All Notifications</h3>
                  <p className="text-white text-sm opacity-90">Master control for all alerts</p>
                </div>
              </div>
              <button
                onClick={() => handleToggle('masterToggle')}
                className={`relative w-14 h-7 rounded-full transition-all ${
                  notificationSettings.masterToggle 
                    ? 'bg-green-500' 
                    : 'bg-white bg-opacity-30'
                }`}
              >
                <div
                  className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${
                    notificationSettings.masterToggle ? 'left-8' : 'left-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Warning if master toggle is off */}
        {!notificationSettings.masterToggle && (
          <div className="mx-6 mb-6">
            <div className="bg-blue-500 bg-opacity-30 backdrop-blur-md rounded-2xl p-4 shadow-lg border-2 border-blue-400 border-opacity-50">
              <div className="flex items-start gap-3">
                <div className="text-2xl">ℹ️</div>
                <div>
                  <h4 className="text-white font-bold mb-1">Notifications Currently Off</h4>
                  <p className="text-white text-sm opacity-95">
                    All notifications are disabled. Enable the toggle above to turn on reminders and alerts that support your recovery journey.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Notification Categories */}
        {notificationCategories.map((category, catIdx) => (
          <div key={catIdx} className="mx-6 mb-6">
            <h3 className="text-white text-sm font-semibold mb-3 opacity-80">{category.title}</h3>
            <div className="space-y-3">
              {category.items.map((item) => (
                <div
                  key={item.key}
                  className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-white border-opacity-30"
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="text-2xl mt-1">{item.icon}</div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="text-white font-semibold">{item.title}</h4>
                          {item.recommended && (
                            <span className="bg-yellow-400 text-yellow-900 text-xs px-2 py-0.5 rounded-full font-semibold">
                              Recommended
                            </span>
                          )}
                        </div>
                        <p className="text-white text-sm opacity-90">{item.description}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleToggle(item.key)}
                      disabled={!notificationSettings.masterToggle}
                      className={`relative w-12 h-6 rounded-full transition-all flex-shrink-0 ${
                        !notificationSettings.masterToggle
                          ? 'bg-gray-400 opacity-50 cursor-not-allowed'
                          : notificationSettings[item.key]
                          ? 'bg-green-500' 
                          : 'bg-white bg-opacity-30'
                      }`}
                    >
                      <div
                        className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                          notificationSettings[item.key] ? 'left-7' : 'left-1'
                        }`}
                      />
                    </button>
                  </div>

                  {/* Time Picker */}
                  {item.hasTimePicker && notificationSettings[item.key] && notificationSettings.masterToggle && (
                    <div className="mt-3 pt-3 border-t border-white border-opacity-20">
                      <label className="text-white text-sm font-medium mb-2 block">Reminder Time</label>
                      <input
                        type="time"
                        value={item.timeValue}
                        onChange={(e) => item.setTime(e.target.value)}
                        className="w-full bg-white bg-opacity-30 backdrop-blur-sm rounded-xl px-4 py-2 text-white font-semibold focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
                      />
                    </div>
                  )}

                  {/* Frequency Selector */}
                  {item.hasFrequency && notificationSettings[item.key] && notificationSettings.masterToggle && (
                    <div className="mt-3 pt-3 border-t border-white border-opacity-20">
                      <label className="text-white text-sm font-medium mb-2 block">Remind me every</label>
                      <select
                        value={item.frequencyValue}
                        onChange={(e) => item.setFrequency(e.target.value)}
                        className="w-full bg-white bg-opacity-30 backdrop-blur-sm rounded-xl px-4 py-2 text-white font-semibold focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
                      >
                        <option value="2">2 hours</option>
                        <option value="4">4 hours</option>
                        <option value="6">6 hours</option>
                        <option value="8">8 hours</option>
                      </select>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Notification Style */}
        <div className="mx-6 mb-6">
          <h3 className="text-white text-sm font-semibold mb-3 opacity-80">Notification Style</h3>
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-white border-opacity-30">
            <div className="space-y-3">
              <button className="w-full flex items-center justify-between p-3 bg-white bg-opacity-10 rounded-xl hover:bg-opacity-20 transition-all">
                <div className="flex items-center gap-3">
                  <span className="text-xl">🔊</span>
                  <span className="text-white font-medium">Sound</span>
                </div>
                <span className="text-white text-sm opacity-70">Default</span>
              </button>

              <button className="w-full flex items-center justify-between p-3 bg-white bg-opacity-10 rounded-xl hover:bg-opacity-20 transition-all">
                <div className="flex items-center gap-3">
                  <span className="text-xl">📳</span>
                  <span className="text-white font-medium">Vibration</span>
                </div>
                <span className="text-white text-sm opacity-70">On</span>
              </button>

              <button className="w-full flex items-center justify-between p-3 bg-white bg-opacity-10 rounded-xl hover:bg-opacity-20 transition-all">
                <div className="flex items-center gap-3">
                  <span className="text-xl">💡</span>
                  <span className="text-white font-medium">LED Light</span>
                </div>
                <span className="text-white text-sm opacity-70">Blue</span>
              </button>
            </div>
          </div>
        </div>

        {/* Do Not Disturb */}
        <div className="mx-6 mb-6">
          <h3 className="text-white text-sm font-semibold mb-3 opacity-80">Quiet Hours</h3>
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-white border-opacity-30">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🌙</span>
                <div>
                  <h4 className="text-white font-semibold">Do Not Disturb</h4>
                  <p className="text-white text-xs opacity-90">Silence non-urgent notifications</p>
                </div>
              </div>
              <button
                className="relative w-12 h-6 rounded-full bg-white bg-opacity-30"
              >
                <div className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-white text-xs font-medium mb-1 block opacity-80">From</label>
                <input
                  type="time"
                  defaultValue="22:00"
                  className="w-full bg-white bg-opacity-20 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
                />
              </div>
              <div>
                <label className="text-white text-xs font-medium mb-1 block opacity-80">To</label>
                <input
                  type="time"
                  defaultValue="07:00"
                  className="w-full bg-white bg-opacity-20 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Test Notification */}
        <div className="mx-6 mb-6">
          <button 
            onClick={() => {
              if (notificationSettings.masterToggle) {
                alert('🔔 Test Notification\n\nYou\'re doing great! Keep up the amazing work on your recovery journey. 💪');
              } else {
                alert('Please enable notifications first!');
              }
            }}
            className="w-full bg-white bg-opacity-20 backdrop-blur-md rounded-full p-4 shadow-lg border border-white border-opacity-30 hover:bg-opacity-30 transition-all"
          >
            <span className="text-white text-lg font-semibold">Send Test Notification</span>
          </button>
        </div>

        {/* Save Button */}
        <div className="mx-6 mb-6">
          <button 
            onClick={() => {
              alert('Notification settings saved successfully!');
              onBack();
            }}
            className="w-full bg-gradient-to-r from-green-500 to-emerald-600 rounded-full p-4 shadow-xl border-2 border-white border-opacity-40 hover:shadow-2xl transition-all"
          >
            <span className="text-white text-lg font-bold">Save Settings</span>
          </button>
        </div>

        {/* Info Card */}
        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 shadow-lg border border-white border-opacity-30">
            <div className="flex items-start gap-3">
              <div className="text-2xl">💡</div>
              <div>
                <h4 className="text-white font-semibold mb-2">About Notifications</h4>
                <ul className="text-white text-sm opacity-90 space-y-1">
                  <li>• Notifications help maintain your wellness routine</li>
                  <li>• Emergency alerts are always enabled for your safety</li>
                  <li>• You can customize times to fit your schedule</li>
                  <li>• All reminders are designed to support, not stress you</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-25px) translateX(15px);
          }
          50% {
            transform: translateY(-15px) translateX(-15px);
          }
          75% {
            transform: translateY(-35px) translateX(8px);
          }
        }
      `}</style>
    </div>
  );
}

// Data Sharing Screen function
function DataSharingScreen({ onBack, onNavigate }) {
  const [particles] = useState(
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 4 + 3,
      delay: Math.random() * 2
    }))
  );

  const [dataSettings, setDataSettings] = useState({
    analytics: false,
    crashReports: false,
    activityData: false,
    moodTracking: false,
    personalInfo: false
  });

  // Load settings from localStorage and save on change
  useEffect(() => {
    const savedSettings = localStorage.getItem('mindaware_data_sharing_settings');
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings);
        setDataSettings(prev => ({ ...prev, ...parsed }));
      } catch (error) {
        console.error('Error loading data sharing settings:', error);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('mindaware_data_sharing_settings', JSON.stringify(dataSettings));
  }, [dataSettings]);

  const handleToggle = (key) => {
    setDataSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const dataOptions = [
    {
      key: 'analytics',
      title: 'Usage Analytics',
      description: 'Help us improve by sharing anonymous app usage data',
      icon: '📊'
    },
    {
      key: 'crashReports',
      title: 'Crash Reports',
      description: 'Automatically send crash reports to help fix bugs',
      icon: '🐛'
    },
    {
      key: 'activityData',
      title: 'Activity Data',
      description: 'Share your activity streaks and progress (anonymized)',
      icon: '📈'
    },
    {
      key: 'moodTracking',
      title: 'Mood Tracking',
      description: 'Allow mood data to help research (fully anonymous)',
      icon: '😊'
    },
    {
      key: 'personalInfo',
      title: 'Personal Information',
      description: 'Share profile data with healthcare providers (optional)',
      icon: '👤'
    }
  ];

  return (
    <div className="relative w-full min-h-screen overflow-auto bg-gradient-to-br from-blue-400 via-purple-400 to-purple-600">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="fixed rounded-full bg-white opacity-40 pointer-events-none"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animation: `float ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`
          }}
        />
      ))}

      <div className="relative z-10 pb-24">
        {/* Header */}
        <div className="pt-8 pb-6 px-6">
          <div className="flex items-center gap-4">
            <button 
              onClick={onBack}
              className="w-10 h-10 rounded-full bg-white bg-opacity-20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-opacity-30 transition-all">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-white">Data Sharing</h1>
              <p className="text-white text-sm opacity-90">Control what data you share</p>
            </div>
          </div>
        </div>

        {/* Privacy Notice */}
        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-6 shadow-lg border border-white border-opacity-30">
            <div className="flex items-start gap-3 mb-4">
              <div className="text-3xl">🔒</div>
              <div>
                <h3 className="text-white text-lg font-bold mb-2">Your Privacy Matters</h3>
                <p className="text-white text-sm opacity-90 leading-relaxed">
                  We respect your privacy. <strong>All data sharing is OFF by default</strong> and completely optional. 
                  You must explicitly enable each type of data sharing below. Your personal conversations and sensitive 
                  information are never shared without your explicit consent.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Data Sharing Options */}
        <div className="mx-6 mb-6">
          <h3 className="text-white text-sm font-semibold mb-3 opacity-80">Data Sharing Preferences</h3>
          
          {/* Info about all data sharing being OFF */}
          {!Object.values(dataSettings).some(v => v === true) && (
            <div className="bg-blue-500 bg-opacity-30 backdrop-blur-md rounded-2xl p-4 shadow-lg border-2 border-blue-400 border-opacity-50 mb-3">
              <div className="flex items-start gap-3">
                <div className="text-2xl">ℹ️</div>
                <div>
                  <h4 className="text-white font-bold mb-1">All Data Sharing Currently OFF</h4>
                  <p className="text-white text-sm opacity-95">
                    You have not enabled any data sharing. This is the default and most private setting. 
                    You can toggle options below if you'd like to contribute to improving the app.
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-3">
            {dataOptions.map((option) => (
              <div
                key={option.key}
                className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-white border-opacity-30"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 flex-1">
                    <div className="text-2xl mt-1">{option.icon}</div>
                    <div className="flex-1">
                      <h4 className="text-white font-semibold mb-1">{option.title}</h4>
                      <p className="text-white text-sm opacity-90">{option.description}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleToggle(option.key)}
                    className={`relative w-12 h-6 rounded-full transition-all flex-shrink-0 ${
                      dataSettings[option.key] 
                        ? 'bg-green-500' 
                        : 'bg-white bg-opacity-30'
                    }`}
                  >
                    <div
                      className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                        dataSettings[option.key] ? 'left-7' : 'left-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Data Usage Summary */}
        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 shadow-lg border border-white border-opacity-30">
            <h3 className="text-white font-semibold mb-3">What We Collect</h3>
            <ul className="space-y-2 text-white text-sm opacity-90">
              <li className="flex items-start gap-2">
                <span className="mt-1">•</span>
                <span>App usage patterns (which features you use most)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1">•</span>
                <span>Technical data (device type, OS version, crash logs)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1">•</span>
                <span>Anonymous aggregated statistics for research</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1">•</span>
                <span>Your preferences and settings choices</span>
              </li>
            </ul>
          </div>
        </div>

        {/* What We Don't Share */}
        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 shadow-lg border border-white border-opacity-30">
            <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
              <span>🚫</span>
              What We Never Share
            </h3>
            <ul className="space-y-2 text-white text-sm opacity-90">
              <li className="flex items-start gap-2">
                <span className="mt-1">•</span>
                <span>Your personal conversations with the chatbot</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1">•</span>
                <span>Specific details about your recovery journey</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1">•</span>
                <span>Your name, email, or identifying information (unless you opt-in)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1">•</span>
                <span>Location data or contacts</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Actions */}
        <div className="mx-6 mb-6 space-y-3">
          <button 
            onClick={() => {
              alert('Your data sharing preferences have been saved!');
              onBack();
            }}
            className="w-full bg-gradient-to-r from-green-500 to-emerald-600 rounded-full p-4 shadow-xl border-2 border-white border-opacity-40 hover:shadow-2xl transition-all"
          >
            <span className="text-white text-lg font-bold">Save Preferences</span>
          </button>

          <button 
            onClick={() => {
              if (window.confirm('This will disable all data sharing. Continue?')) {
                setDataSettings({
                  analytics: false,
                  crashReports: false,
                  activityData: false,
                  moodTracking: false,
                  personalInfo: false
                });
                alert('All data sharing has been disabled.');
              }
            }}
            className="w-full bg-white bg-opacity-20 backdrop-blur-md rounded-full p-4 shadow-lg border border-white border-opacity-30 hover:bg-opacity-30 transition-all"
          >
            <span className="text-white text-lg font-semibold">Disable All Sharing</span>
          </button>
        </div>

        {/* Learn More */}
{/* Learn More */}
<div className="mx-6 mb-6">
  <button 
    onClick={() => onNavigate('privacy')}
    className="w-full bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-white border-opacity-30 hover:bg-opacity-30 transition-all flex items-center justify-between"
  >
    <span className="text-white font-semibold">Privacy Policy & Terms</span>
    <ChevronRight className="w-5 h-5 text-white" />
  </button>
</div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-25px) translateX(15px);
          }
          50% {
            transform: translateY(-15px) translateX(-15px);
          }
          75% {
            transform: translateY(-35px) translateX(8px);
          }
        }
      `}</style>
    </div>
  );
}

// Privacy Policy & Terms Screen function
function PrivacyPolicyScreen({ onBack }) {
  const [particles] = useState(
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 4 + 3,
      delay: Math.random() * 2
    }))
  );

  const [activeTab, setActiveTab] = useState('privacy'); // 'privacy' or 'terms'

  return (
    <div className="relative w-full min-h-screen overflow-auto bg-gradient-to-br from-blue-400 via-purple-400 to-purple-600">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="fixed rounded-full bg-white opacity-40 pointer-events-none"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animation: `float ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`
          }}
        />
      ))}

      <div className="relative z-10 pb-24">
        {/* Header */}
        <div className="pt-8 pb-6 px-6">
          <div className="flex items-center gap-4">
            <button 
              onClick={onBack}
              className="w-10 h-10 rounded-full bg-white bg-opacity-20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-opacity-30 transition-all">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-white">Legal Information</h1>
              <p className="text-white text-sm opacity-90">Privacy & Terms</p>
            </div>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-full p-1 flex gap-1">
            <button
              onClick={() => setActiveTab('privacy')}
              className={`flex-1 py-3 px-6 rounded-full font-semibold transition-all ${
                activeTab === 'privacy'
                  ? 'bg-white text-purple-600 shadow-lg'
                  : 'text-white'
              }`}
            >
              Privacy Policy
            </button>
            <button
              onClick={() => setActiveTab('terms')}
              className={`flex-1 py-3 px-6 rounded-full font-semibold transition-all ${
                activeTab === 'terms'
                  ? 'bg-white text-purple-600 shadow-lg'
                  : 'text-white'
              }`}
            >
              Terms of Service
            </button>
          </div>
        </div>

        {/* Content */}
        {activeTab === 'privacy' ? (
          <div className="mx-6 mb-6 space-y-4">
            {/* Last Updated */}
            <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 border border-white border-opacity-30">
              <p className="text-white text-sm">
                <strong>Last Updated:</strong> January 10, 2026
              </p>
            </div>

            {/* Introduction */}
            <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 border border-white border-opacity-30">
              <h2 className="text-white text-xl font-bold mb-3">Introduction</h2>
              <p className="text-white text-sm opacity-90 leading-relaxed">
                At MindAware, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application. Please read this privacy policy carefully.
              </p>
            </div>

            {/* Information We Collect */}
            <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 border border-white border-opacity-30">
              <h2 className="text-white text-xl font-bold mb-3">Information We Collect</h2>
              
              <div className="space-y-3">
                <div>
                  <h3 className="text-white font-semibold mb-2">Personal Information</h3>
                  <ul className="text-white text-sm opacity-90 space-y-1">
                    <li>• Name and email address (if you create an account)</li>
                    <li>• Profile information you choose to provide</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-white font-semibold mb-2">Health & Wellness Data</h3>
                  <ul className="text-white text-sm opacity-90 space-y-1">
                    <li>• Mood logs and emotional check-ins</li>
                    <li>• Activity streaks and progress data</li>
                    <li>• Meditation and breathing exercise usage</li>
                    <li>• Chatbot conversations (stored locally on your device)</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-white font-semibold mb-2">Usage Data</h3>
                  <ul className="text-white text-sm opacity-90 space-y-1">
                    <li>• App features you use and frequency</li>
                    <li>• Session duration and app interactions</li>
                    <li>• Device information and operating system</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* How We Use Your Information */}
            <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 border border-white border-opacity-30">
              <h2 className="text-white text-xl font-bold mb-3">How We Use Your Information</h2>
              <ul className="text-white text-sm opacity-90 space-y-2">
                <li>• To provide and maintain our services</li>
                <li>• To personalize your experience</li>
                <li>• To track your progress and provide meaningful insights</li>
                <li>• To send you notifications (only if you opt-in)</li>
                <li>• To improve our app through anonymous analytics</li>
                <li>• To ensure the security of our services</li>
              </ul>
            </div>

            {/* Data Security */}
            <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 border border-white border-opacity-30">
              <h2 className="text-white text-xl font-bold mb-3">Data Security</h2>
              <p className="text-white text-sm opacity-90 leading-relaxed mb-3">
                We use administrative, technical, and physical security measures to protect your personal information. Your data is encrypted and stored securely.
              </p>
              <div className="bg-white bg-opacity-10 rounded-xl p-3">
                <p className="text-white text-sm">
                  <strong>Important:</strong> Your chatbot conversations are stored locally on your device and are never sent to our servers unless you explicitly choose to share feedback.
                </p>
              </div>
            </div>

            {/* Your Privacy Rights */}
            <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 border border-white border-opacity-30">
              <h2 className="text-white text-xl font-bold mb-3">Your Privacy Rights</h2>
              <p className="text-white text-sm opacity-90 leading-relaxed mb-2">You have the right to:</p>
              <ul className="text-white text-sm opacity-90 space-y-2">
                <li>• Access your personal data</li>
                <li>• Correct inaccurate data</li>
                <li>• Request deletion of your data</li>
                <li>• Opt-out of data collection</li>
                <li>• Export your data</li>
                <li>• Withdraw consent at any time</li>
              </ul>
            </div>

            {/* Third-Party Services */}
            <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 border border-white border-opacity-30">
              <h2 className="text-white text-xl font-bold mb-3">Third-Party Services</h2>
              <p className="text-white text-sm opacity-90 leading-relaxed">
                We may use third-party services for analytics and crash reporting. These services have their own privacy policies. We do not sell your personal information to third parties.
              </p>
            </div>

            {/* Children's Privacy */}
            <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 border border-white border-opacity-30">
              <h2 className="text-white text-xl font-bold mb-3">Children's Privacy</h2>
              <p className="text-white text-sm opacity-90 leading-relaxed">
                MindAware is intended for users aged 13 and above. We do not knowingly collect personal information from children under 13. If you believe we have collected information from a child under 13, please contact us immediately.
              </p>
            </div>

            {/* Changes to Privacy Policy */}
            <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 border border-white border-opacity-30">
              <h2 className="text-white text-xl font-bold mb-3">Changes to This Policy</h2>
              <p className="text-white text-sm opacity-90 leading-relaxed">
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy in the app and updating the "Last Updated" date.
              </p>
            </div>

            {/* Contact Information */}
            <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 border border-white border-opacity-30">
              <h2 className="text-white text-xl font-bold mb-3">Contact Us</h2>
              <p className="text-white text-sm opacity-90 leading-relaxed mb-3">
                If you have questions about this Privacy Policy, please contact us:
              </p>
              <div className="space-y-2 text-white text-sm">
                <p>📧 Email: privacy@mindaware.com</p>
                <p>📞 Phone: +91 123 456 7890</p>
                <p>🏢 Address: MindAware Inc., Mumbai, Maharashtra, India</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="mx-6 mb-6 space-y-4">
            {/* Last Updated */}
            <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 border border-white border-opacity-30">
              <p className="text-white text-sm">
                <strong>Last Updated:</strong> January 10, 2026
              </p>
            </div>

            {/* Introduction */}
            <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 border border-white border-opacity-30">
              <h2 className="text-white text-xl font-bold mb-3">Terms of Service</h2>
              <p className="text-white text-sm opacity-90 leading-relaxed">
                Welcome to MindAware. By accessing or using our app, you agree to be bound by these Terms of Service. Please read them carefully before using our services.
              </p>
            </div>

            {/* Acceptance of Terms */}
            <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 border border-white border-opacity-30">
              <h2 className="text-white text-xl font-bold mb-3">1. Acceptance of Terms</h2>
              <p className="text-white text-sm opacity-90 leading-relaxed">
                By creating an account or using MindAware, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service and our Privacy Policy.
              </p>
            </div>

            {/* Eligibility */}
            <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 border border-white border-opacity-30">
              <h2 className="text-white text-xl font-bold mb-3">2. Eligibility</h2>
              <p className="text-white text-sm opacity-90 leading-relaxed mb-2">
                To use MindAware, you must:
              </p>
              <ul className="text-white text-sm opacity-90 space-y-1">
                <li>• Be at least 13 years of age</li>
                <li>• Have the legal capacity to enter into these Terms</li>
                <li>• Provide accurate and complete information</li>
                <li>• Comply with all applicable laws</li>
              </ul>
            </div>

            {/* Medical Disclaimer */}
            <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 border border-white border-opacity-30">
              <h2 className="text-white text-xl font-bold mb-3">3. Medical Disclaimer</h2>
              <div className="bg-red-500 bg-opacity-30 rounded-xl p-4 mb-3 border-2 border-red-400 border-opacity-50">
                <p className="text-white text-sm font-bold mb-2">⚠️ IMPORTANT</p>
                <p className="text-white text-sm leading-relaxed">
                  MindAware is NOT a substitute for professional medical advice, diagnosis, or treatment. Our app is designed for educational and wellness purposes only.
                </p>
              </div>
              <ul className="text-white text-sm opacity-90 space-y-2">
                <li>• Always seek the advice of qualified healthcare providers</li>
                <li>• Never disregard professional medical advice</li>
                <li>• In case of emergency, call your local emergency number</li>
                <li>• The chatbot provides support, not medical treatment</li>
              </ul>
            </div>

            {/* User Responsibilities */}
            <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 border border-white border-opacity-30">
              <h2 className="text-white text-xl font-bold mb-3">4. User Responsibilities</h2>
              <p className="text-white text-sm opacity-90 leading-relaxed mb-2">You agree to:</p>
              <ul className="text-white text-sm opacity-90 space-y-2">
                <li>• Use the app only for lawful purposes</li>
                <li>• Keep your account credentials secure</li>
                <li>• Provide accurate information</li>
                <li>• Not share sensitive personal health information publicly</li>
                <li>• Not attempt to hack or disrupt our services</li>
                <li>• Respect the privacy of others</li>
              </ul>
            </div>

            {/* Intellectual Property */}
            <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 border border-white border-opacity-30">
              <h2 className="text-white text-xl font-bold mb-3">5. Intellectual Property</h2>
              <p className="text-white text-sm opacity-90 leading-relaxed">
                All content, features, and functionality of MindAware are owned by us and are protected by copyright, trademark, and other intellectual property laws. You may not copy, modify, or distribute our content without permission.
              </p>
            </div>

            {/* User Content */}
            <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 border border-white border-opacity-30">
              <h2 className="text-white text-xl font-bold mb-3">6. User Content</h2>
              <p className="text-white text-sm opacity-90 leading-relaxed mb-2">
                You retain ownership of any content you create in the app (mood logs, journal entries, etc.). By using our app, you grant us a license to:
              </p>
              <ul className="text-white text-sm opacity-90 space-y-1">
                <li>• Store your content on our servers</li>
                <li>• Use anonymized data for research and improvement</li>
                <li>• Process your data as described in our Privacy Policy</li>
              </ul>
            </div>

            {/* Limitation of Liability */}
            <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 border border-white border-opacity-30">
              <h2 className="text-white text-xl font-bold mb-3">7. Limitation of Liability</h2>
              <p className="text-white text-sm opacity-90 leading-relaxed">
                MindAware is provided "as is" without warranties of any kind. We are not liable for any damages arising from your use of the app, including but not limited to direct, indirect, or consequential damages.
              </p>
            </div>

            {/* Termination */}
            <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 border border-white border-opacity-30">
              <h2 className="text-white text-xl font-bold mb-3">8. Termination</h2>
              <p className="text-white text-sm opacity-90 leading-relaxed">
                We reserve the right to suspend or terminate your account if you violate these Terms. You may also delete your account at any time through the app settings.
              </p>
            </div>

            {/* Changes to Terms */}
            <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 border border-white border-opacity-30">
              <h2 className="text-white text-xl font-bold mb-3">9. Changes to Terms</h2>
              <p className="text-white text-sm opacity-90 leading-relaxed">
                We may update these Terms from time to time. Continued use of the app after changes constitutes acceptance of the new Terms.
              </p>
            </div>

            {/* Governing Law */}
            <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 border border-white border-opacity-30">
              <h2 className="text-white text-xl font-bold mb-3">10. Governing Law</h2>
              <p className="text-white text-sm opacity-90 leading-relaxed">
                These Terms are governed by the laws of India. Any disputes shall be resolved in the courts of Mumbai, Maharashtra.
              </p>
            </div>

            {/* Contact Information */}
            <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 border border-white border-opacity-30">
              <h2 className="text-white text-xl font-bold mb-3">Contact Us</h2>
              <p className="text-white text-sm opacity-90 leading-relaxed mb-3">
                Questions about these Terms? Contact us:
              </p>
              <div className="space-y-2 text-white text-sm">
                <p>📧 Email: legal@mindaware.com</p>
                <p>📞 Phone: +91 123 456 7890</p>
                <p>🏢 Address: MindAware Inc., Mumbai, Maharashtra, India</p>
              </div>
            </div>
          </div>
        )}

        {/* Accept Button */}
        <div className="mx-6 mb-6">
          <button 
            onClick={onBack}
            className="w-full bg-gradient-to-r from-green-500 to-emerald-600 rounded-full p-4 shadow-xl border-2 border-white border-opacity-40 hover:shadow-2xl transition-all"
          >
            <span className="text-white text-lg font-bold">I Understand & Agree</span>
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-25px) translateX(15px);
          }
          50% {
            transform: translateY(-15px) translateX(-15px);
          }
          75% {
            transform: translateY(-35px) translateX(8px);
          }
        }
      `}</style>
    </div>
  );
}

// Password Screen function
function PasswordScreen({ onBack }) {
  const [particles] = useState(
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 4 + 3,
      delay: Math.random() * 2
    }))
  );

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [saving, setSaving] = useState(false);

  // Calculate password strength
  const calculatePasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength++;
    return strength;
  };

  const handleNewPasswordChange = (value) => {
    setNewPassword(value);
    setPasswordStrength(calculatePasswordStrength(value));
  };

  const getStrengthColor = () => {
    if (passwordStrength <= 1) return 'bg-red-500';
    if (passwordStrength <= 3) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getStrengthText = () => {
    if (passwordStrength <= 1) return 'Weak';
    if (passwordStrength <= 3) return 'Medium';
    return 'Strong';
  };

  const handleSavePassword = () => {
    // Validation
    if (!currentPassword.trim()) {
      alert('Please enter your current password');
      return;
    }

    if (!newPassword.trim()) {
      alert('Please enter a new password');
      return;
    }

    if (newPassword.length < 8) {
      alert('Password must be at least 8 characters long');
      return;
    }

    if (newPassword !== confirmPassword) {
      alert('New passwords do not match');
      return;
    }

    if (currentPassword === newPassword) {
      alert('New password must be different from current password');
      return;
    }

    if (passwordStrength < 2) {
      if (!window.confirm('Your password is weak. Do you want to continue anyway?')) {
        return;
      }
    }
    setSaving(true);

    // Simulate API call
    setTimeout(() => {
      setSaving(false);
      alert('Password changed successfully!');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setPasswordStrength(0);
      onBack();
    }, 1500);
  };

  const passwordRequirements = [
    { text: 'At least 8 characters', met: newPassword.length >= 8 },
    { text: 'Contains uppercase letter', met: /[A-Z]/.test(newPassword) },
    { text: 'Contains lowercase letter', met: /[a-z]/.test(newPassword) },
    { text: 'Contains number', met: /\d/.test(newPassword) },
    { text: 'Contains special character', met: /[!@#$%^&*(),.?":{}|<>]/.test(newPassword) }
  ];

  return (
    <div className="relative w-full min-h-screen overflow-auto bg-gradient-to-br from-blue-400 via-purple-400 to-purple-600">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="fixed rounded-full bg-white opacity-40 pointer-events-none"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animation: `float ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`
          }}
        />
      ))}

      <div className="relative z-10 pb-24">
        {/* Header */}
        <div className="pt-8 pb-6 px-6">
          <div className="flex items-center gap-4">
            <button 
              onClick={onBack}
              className="w-10 h-10 rounded-full bg-white bg-opacity-20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-opacity-30 transition-all">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-white">Change Password</h1>
              <p className="text-white text-sm opacity-90">Update your password</p>
            </div>
          </div>
        </div>

        {/* Security Notice */}
        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-5 shadow-lg border border-white border-opacity-30">
            <div className="flex items-start gap-3">
              <div className="text-3xl">🔐</div>
              <div>
                <h3 className="text-white text-lg font-bold mb-2">Keep Your Account Secure</h3>
                <p className="text-white text-sm opacity-90 leading-relaxed">
                  Choose a strong password that you don't use elsewhere. We recommend using a mix of letters, numbers, and special characters.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Password Form */}
        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-6 shadow-lg border border-white border-opacity-30">
            <div className="space-y-5">
              {/* Current Password */}
              <div>
                <label className="text-white text-sm font-semibold mb-2 block">Current Password</label>
                <div className="relative">
                  <input
                    type={showCurrentPassword ? "text" : "password"}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="Enter current password"
                    className="w-full bg-white bg-opacity-30 backdrop-blur-sm rounded-xl px-4 py-3 pr-12 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white opacity-70 hover:opacity-100 transition-all"
                  >
                    {showCurrentPassword ? (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                        <line x1="1" y1="1" x2="23" y2="23"/>
                      </svg>
                    ) : (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        <circle cx="12" cy="12" r="3"/>
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* New Password */}
              <div>
                <label className="text-white text-sm font-semibold mb-2 block">New Password</label>
                <div className="relative">
                  <input
                    type={showNewPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => handleNewPasswordChange(e.target.value)}
                    placeholder="Enter new password"
                    className="w-full bg-white bg-opacity-30 backdrop-blur-sm rounded-xl px-4 py-3 pr-12 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white opacity-70 hover:opacity-100 transition-all"
                  >
                    {showNewPassword ? (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                        <line x1="1" y1="1" x2="23" y2="23"/>
                      </svg>
                    ) : (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        <circle cx="12" cy="12" r="3"/>
                      </svg>
                    )}
                  </button>
                </div>

                {/* Password Strength Indicator */}
                {newPassword && (
                  <div className="mt-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white text-xs font-medium">Password Strength:</span>
                      <span className="text-white text-xs font-bold">{getStrengthText()}</span>
                    </div>
                    <div className="w-full bg-white bg-opacity-20 rounded-full h-2 overflow-hidden">
                      <div 
                        className={`h-full ${getStrengthColor()} transition-all duration-300`}
                        style={{ width: `${(passwordStrength / 5) * 100}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Confirm New Password */}
              <div>
                <label className="text-white text-sm font-semibold mb-2 block">Confirm New Password</label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm new password"
                    className="w-full bg-white bg-opacity-30 backdrop-blur-sm rounded-xl px-4 py-3 pr-12 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white opacity-70 hover:opacity-100 transition-all"
                  >
                    {showConfirmPassword ? (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                        <line x1="1" y1="1" x2="23" y2="23"/>
                      </svg>
                    ) : (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        <circle cx="12" cy="12" r="3"/>
                      </svg>
                    )}
                  </button>
                </div>

                {/* Password Match Indicator */}
                {confirmPassword && (
                  <div className="mt-2">
                    {newPassword === confirmPassword ? (
                      <div className="flex items-center gap-2 text-green-300 text-sm">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                          <polyline points="22 4 12 14.01 9 11.01"/>
                        </svg>
                        <span>Passwords match</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-red-300 text-sm">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="10"/>
                          <line x1="15" y1="9" x2="9" y2="15"/>
                          <line x1="9" y1="9" x2="15" y2="15"/>
                        </svg>
                        <span>Passwords do not match</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Password Requirements */}
        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 shadow-lg border border-white border-opacity-30">
            <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
              <span>✓</span>
              Password Requirements
            </h3>
            <ul className="space-y-2">
              {passwordRequirements.map((req, idx) => (
                <li 
                  key={idx}
                  className={`flex items-center gap-2 text-sm transition-all ${
                    req.met ? 'text-green-300' : 'text-white opacity-70'
                  }`}
                >
                  {req.met ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                      <polyline points="22 4 12 14.01 9 11.01"/>
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"/>
                    </svg>
                  )}
                  <span>{req.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Save Button */}
        <div className="mx-6 mb-6">
          <button 
            onClick={handleSavePassword}
            disabled={saving}
            className={`w-full bg-gradient-to-r from-green-500 to-emerald-600 rounded-full p-4 shadow-xl border-2 border-white border-opacity-40 hover:shadow-2xl transition-all ${
              saving ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            <span className="text-white text-lg font-bold">
              {saving ? 'Saving...' : 'Change Password'}
            </span>
          </button>
        </div>

        {/* Additional Options */}
        <div className="mx-6 mb-6">
          <button className="w-full bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-white border-opacity-30 hover:bg-opacity-30 transition-all">
            <span className="text-white font-semibold">Forgot Password?</span>
          </button>
        </div>

        {/* Security Tips */}
        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 shadow-lg border border-white border-opacity-30">
            <div className="flex items-start gap-3">
              <div className="text-2xl">💡</div>
              <div>
                <h4 className="text-white font-semibold mb-2">Password Tips</h4>
                <ul className="text-white text-sm opacity-90 space-y-1">
                  <li>• Don't reuse passwords from other accounts</li>
                  <li>• Use a password manager for better security</li>
                  <li>• Change your password regularly</li>
                  <li>• Never share your password with anyone</li>
                  <li>• Avoid common words or personal information</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-25px) translateX(15px);
          }
          50% {
            transform: translateY(-15px) translateX(-15px);
          }
          75% {
            transform: translateY(-35px) translateX(8px);
          }
        }
      `}</style>
    </div>
  );
}

// ContactUsScreen function 
function ContactUsScreen({ onBack }) {
  const [particles] = useState(
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 4 + 3,
      delay: Math.random() * 2
    }))
  );

  const [message, setMessage] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [sending, setSending] = useState(false);

  const handleSend = () => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      alert('Please fill in all fields');
      return;
    }

    if (!email.includes('@')) {
      alert('Please enter a valid email address');
      return;
    }

    setSending(true);
    
    // Simulate sending
    setTimeout(() => {
      setSending(false);
      alert('Message sent successfully! We\'ll get back to you soon.');
      setMessage('');
      setName('');
      setEmail('');
    }, 1500);
  };

  return (
    <div className="relative w-full min-h-screen overflow-auto bg-gradient-to-br from-blue-400 via-purple-400 to-purple-600">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="fixed rounded-full bg-white opacity-40 pointer-events-none"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animation: `float ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`
          }}
        />
      ))}

      <div className="relative z-10 pb-24">
        {/* Header */}
        <div className="pt-8 pb-6 px-6">
          <div className="flex items-center gap-4">
            <button 
              onClick={onBack}
              className="w-10 h-10 rounded-full bg-white bg-opacity-20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-opacity-30 transition-all">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-2xl font-bold text-white">Contact Us</h1>
          </div>
        </div>

        {/* Contact Info Cards */}
        <div className="mx-6 mb-6 space-y-3">
          <a 
            href="tel:+1234567890"
            className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-white border-opacity-30 hover:bg-opacity-30 transition-all flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-full bg-white bg-opacity-30 flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </div>
            <div>
              <h3 className="text-white font-semibold text-base">Phone</h3>
              <p className="text-white text-sm opacity-90">+91 123 456 7890</p>
            </div>
          </a>

          <a 
            href="mailto:support@mindaware.com"
            className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-white border-opacity-30 hover:bg-opacity-30 transition-all flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-full bg-white bg-opacity-30 flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </div>
            <div>
              <h3 className="text-white font-semibold text-base">Email</h3>
              <p className="text-white text-sm opacity-90">support@mindaware.com</p>
            </div>
          </a>
        </div>

        {/* Contact Form */}
        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-6 shadow-lg border border-white border-opacity-30">
            <div className="flex items-center justify-center gap-3 mb-6">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              <h2 className="text-white text-2xl font-bold">CONTACT US</h2>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-white text-sm font-semibold mb-2 block">Your Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full bg-white bg-opacity-30 backdrop-blur-sm rounded-xl px-4 py-3 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 transition-all"
                />
              </div>

              <div>
                <label className="text-white text-sm font-semibold mb-2 block">Your Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full bg-white bg-opacity-30 backdrop-blur-sm rounded-xl px-4 py-3 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 transition-all"
                />
              </div>

              <div>
                <label className="text-white text-sm font-semibold mb-2 block">Your Message</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type your message..."
                  rows={6}
                  className="w-full bg-white bg-opacity-30 backdrop-blur-sm rounded-xl px-4 py-3 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 transition-all resize-none"
                />
              </div>

              <button 
                onClick={handleSend}
                disabled={sending}
                className={`w-full bg-white bg-opacity-30 backdrop-blur-sm rounded-full p-4 shadow-lg border-2 border-white border-opacity-40 hover:bg-opacity-40 transition-all ${
                  sending ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                <span className="text-white text-lg font-bold">
                  {sending ? 'Sending...' : 'Send'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Help Section */}
        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 shadow-lg border border-white border-opacity-30">
            <div className="flex items-start gap-3">
              <div className="text-2xl">💡</div>
              <div>
                <h4 className="text-white font-semibold mb-2">Need Immediate Help?</h4>
                <p className="text-white text-sm opacity-90 mb-3">
                  If you're in crisis or need immediate support, please reach out to these helplines:
                </p>
                <ul className="text-white text-sm opacity-90 space-y-1">
                  <li>• Drug De-addiction Helpline: 14446</li>
                  <li>• Mental Wellness Support: 9152987821</li>
                  <li>• Emergency Services: 112</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-25px) translateX(15px);
          }
          50% {
            transform: translateY(-15px) translateX(-15px);
          }
          75% {
            transform: translateY(-35px) translateX(8px);
          }
        }
      `}</style>
    </div>
  );
}

export default function MindAwareApp() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentScreen, setCurrentScreen] = useState(() => {
    try {
      const saved = window.localStorage.getItem('mindaware-login-state');
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed && parsed.isLoggedIn ? 'home' : 'auth';
      }
    } catch (e) {
      // ignore
    }
    return 'auth';
  }); // 'home', 'relax', 'auth'
  const [particles] = useState(
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 4 + 3,
      delay: Math.random() * 2
    }))
  );

  const [selectedMood, setSelectedMood] = useState(null);
  const [relaxFeedback, setRelaxFeedback] = useState(null);
  const [waveOffset, setWaveOffset] = useState(0);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [glowIntensity, setGlowIntensity] = useState(0);
  const [breathingActive, setBreathingActive] = useState(false);
  const [breathPhase, setBreathPhase] = useState('inhale');
  const [breathCount, setBreathCount] = useState(4);
  const messagesEndRef = useRef(null);
  const [showEmergencyModal, setShowEmergencyModal] = useState(false);

  // Rehab detail selection (opened from Emergency screen)
  const [rehabCenterSelected, setRehabCenterSelected] = useState(null);

  // Activity tracking state
  const [activityData, setActivityData] = useState({
  streak: 0,
  lastActiveDate: null,
  weeklyData: {},
  recentActivities: [],
  moodLog: []
});
  const [isLoadingActivity, setIsLoadingActivity] = useState(true);

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userUid, setUserUid] = useState(null);
  const [userType, setUserType] = useState('user'); // 'user' or 'parent'
  const [childEmail, setChildEmail] = useState(null);

  // Load activity data from storage
  // If `keepLoading` is true, we will NOT set `isLoadingActivity` to false here
  // so the caller (e.g. the auth sync flow) can control when saving/backsync is allowed.
  const loadActivityData = async (userUid = null, keepLoading = false) => {
  try {
    // Load login state
    const loginResult = await safeStorageGet('mindaware-login-state');
    if (loginResult?.value) {
      const loginData = JSON.parse(loginResult.value);
      setIsLoggedIn(loginData.isLoggedIn);
      setUserName(loginData.userName);
      setUserEmail(loginData.userEmail);
      setUserType(loginData.userType || 'user');
      setChildEmail(loginData.childEmail || null);
    }
    
    // Load activity data - use user-specific key if userUid is provided
    const activityKey = userUid ? `mindaware-activity-data-${userUid}` : 'mindaware-activity-data';
    const result = await safeStorageGet(activityKey);
    if (result?.value) {
      const data = JSON.parse(result.value);
      setActivityData({
        streak: data.streak || 0,
        lastActiveDate: data.lastActiveDate || null,
        weeklyData: data.weeklyData || {},
        recentActivities: data.recentActivities || [],
        moodLog: data.moodLog || []
      });
    } else {
      // Reset activity data if no user-specific data found
      setActivityData({
        streak: 0,
        lastActiveDate: null,
        weeklyData: {},
        recentActivities: [],
        moodLog: []
      });
    }
  } catch (error) {
    console.log('Error loading data:', error);
  } finally {
    if (!keepLoading) setIsLoadingActivity(false);
  }
};

  // Helper: compute difference in days between two YYYY-MM-DD strings (dateB - dateA)
  const daysBetween = (dateA, dateB) => {
    if (!dateA || !dateB) return null;
    try {
      const [ay, am, ad] = dateA.split('-').map(Number);
      const [by, bm, bd] = dateB.split('-').map(Number);
      const utcA = Date.UTC(ay, am - 1, ad);
      const utcB = Date.UTC(by, bm - 1, bd);
      return Math.floor((utcB - utcA) / (24 * 60 * 60 * 1000));
    } catch (e) {
      return null;
    }
  };

  // Helper: decrement YYYY-MM-DD by one day
  const prevDateStr = (dateStr) => {
    const [y, m, d] = dateStr.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    dt.setUTCDate(dt.getUTCDate() - 1);
    return dt.toISOString().split('T')[0];
  };

  // Compute streak from recentActivities array (expects items with `date` YYYY-MM-DD)
  const computeStreakFromRecentActivities = (recentActivities) => {
    if (!recentActivities || recentActivities.length === 0) return 0;
    const datesSet = new Set(recentActivities.map(a => a.date));
    // Start from most recent date
    const latestDate = recentActivities[0].date;
    if (!latestDate) return 0;
    let streak = 0;
    let checkDate = latestDate;
    while (datesSet.has(checkDate)) {
      streak += 1;
      checkDate = prevDateStr(checkDate);
    }
    return streak;
  };

// Load stored data once on mount
useEffect(() => {
  loadActivityData();
}, []);

// Listen for Firebase auth changes and sync Firestore
useEffect(() => {
  const unsub = onAuthStateChanged(auth, async (user) => {
    if (user) {
      try {
        setUserUid(user.uid);
        setIsLoggedIn(true);
        setUserEmail(user.email || '');
        setUserName(user.displayName || (user.email ? user.email.split('@')[0] : ''));

        // Load user-specific activity data
        // Keep `isLoadingActivity` true while we pull server data so
        // the save-effect doesn't push an empty local cache to Firestore.
        setIsLoadingActivity(true);
        await loadActivityData(user.uid, true);

        // Fetch user activity from Firestore
        const userDoc = doc(db, 'users', user.uid);
        const snap = await getDoc(userDoc);
        if (snap.exists()) {
          const serverData = snap.data()?.activityData;
          if (serverData) {
            // Merge server and local cached data to avoid losing activities
            try {
              const userActivityKey = `mindaware-activity-data-${user.uid}`;
              const local = await safeStorageGet(userActivityKey);
              const localData = local?.value ? JSON.parse(local.value) : null;

              const serverRecent = serverData.recentActivities || [];
              const localRecent = (localData && localData.recentActivities) || [];

              // Create a map by timestamp to dedupe and keep all activities
              const mergedMap = {};
              [...serverRecent, ...localRecent].forEach(a => {
                if (a && a.timestamp) mergedMap[a.timestamp] = a;
              });
              const mergedRecent = Object.values(mergedMap)
                .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
                .slice(0, 50);

              // Merge weeklyData by summing minutes per date
              const mergedWeekly = { ...(serverData.weeklyData || {}) };
              const localWeekly = (localData && localData.weeklyData) || {};
              Object.keys(localWeekly).forEach(k => {
                mergedWeekly[k] = (mergedWeekly[k] || 0) + (localWeekly[k] || 0);
              });

              const mergedMood = [ ...(serverData.moodLog || []), ...(localData?.moodLog || []) ];

              // Compute streak based on merged recent activities (consecutive dates)
              const computedStreak = computeStreakFromRecentActivities(mergedRecent);
              const merged = {
                streak: computedStreak,
                lastActiveDate: mergedRecent[0]?.date || serverData.lastActiveDate || localData?.lastActiveDate || null,
                weeklyData: mergedWeekly,
                recentActivities: mergedRecent,
                moodLog: mergedMood
              };

              // Persist merged result both locally and on server
              setActivityData(merged);
              try { await safeStorageSet(userActivityKey, JSON.stringify(merged)); } catch (e) { /* ignore */ }
              try { await setDoc(userDoc, { activityData: merged }, { merge: true }); } catch (e) { console.error('Error writing merged server data:', e); }
            } catch (e) {
              console.error('Error merging local and server activity data:', e);
              // Fallback to server data
              setActivityData(serverData);
            }
          }
        } else {
          // If no server data, push local cache to Firestore
          const userActivityKey = `mindaware-activity-data-${user.uid}`;
          const local = await safeStorageGet(userActivityKey);
          if (local?.value) {
            try { await setDoc(userDoc, { activityData: JSON.parse(local.value) }); } catch (e) { console.error('Error writing initial server data:', e); }
          }
        }
      } catch (err) {
        console.error('Auth state load error:', err);
      } finally {
        // Now that server sync attempt is complete, allow saving again
        setIsLoadingActivity(false);
      }
    } else {
      setUserUid(null);
      setIsLoggedIn(false);
      // Reset activity data when user logs out
      setActivityData({
        streak: 0,
        lastActiveDate: null,
        weeklyData: {},
        recentActivities: [],
        moodLog: []
      });
    }
  });

  return () => unsub();
}, []);

// Save activity data to storage whenever it changes
useEffect(() => {
  if (!isLoadingActivity) {
    const saveActivityData = async () => {
      try {
        // Use user-specific key if user is logged in
        const activityKey = userUid ? `mindaware-activity-data-${userUid}` : 'mindaware-activity-data';
        await safeStorageSet(activityKey, JSON.stringify(activityData));
        // If user is logged in via Firebase, also sync to Firestore
        if (userUid) {
          try {
            const userDoc = doc(db, 'users', userUid);
            await setDoc(userDoc, { activityData }, { merge: true });
          } catch (err) {
            console.error('Error saving activity to Firestore:', err);
          }
        }
      } catch (error) {
        console.error('Error saving activity data:', error);
      }
    };
    saveActivityData();
  }
}, [activityData, isLoadingActivity, userUid]);

// For login state: handled by the following effect which always uses safeStorageSet

useEffect(() => {
  if (isLoggedIn) {
    const saveLoginState = async () => {
      try {
        const loginData = {
          isLoggedIn,
          userName,
          userEmail
        };
        await safeStorageSet('mindaware-login-state', JSON.stringify(loginData));
      } catch (error) {
        console.error('Error saving login state:', error);
      }
    };
    saveLoginState();
  }
}, [isLoggedIn, userName, userEmail]);

  const dailyQuotes = [
    "Every step you take away from drugs is a step toward the life you deserve.",
    "Your strength is greater than any craving.",
    "Today is a new opportunity to choose yourself.",
    "Recovery is not a race. You don't have to feel guilty about taking your time."
  ];

  const [currentQuote] = useState(dailyQuotes[0]);

  useEffect(() => {
    const splashTimer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);

    return () => clearTimeout(splashTimer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setWaveOffset(prev => (prev + 1) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let intensity = 0;
    const glowInterval = setInterval(() => {
      intensity = (intensity + 0.02) % 1;
      setGlowIntensity(Math.sin(intensity * Math.PI * 2) * 0.5 + 0.5);
    }, 50);

    return () => clearInterval(glowInterval);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Set up notification scheduler
  useEffect(() => {
    const loadSettings = () => {
      try {
        const savedSettings = localStorage.getItem('mindaware_notification_settings');
        if (savedSettings) {
          return JSON.parse(savedSettings);
        }
      } catch (error) {
        console.error('Error loading notification settings:', error);
      }
      return null;
    };

    const settings = loadSettings();
    if (!settings || !settings.masterToggle) {
      return; // Don't set up scheduler if notifications are disabled
    }

    // Check every minute if a notification should be sent
    const notificationIntervalId = setInterval(() => {
      const currentSettings = loadSettings();
      if (!currentSettings || !currentSettings.masterToggle) {
        return;
      }

      const now = new Date();
      const currentHour = now.getHours();
      const currentMinutes = now.getMinutes();
      const currentTimeStr = `${String(currentHour).padStart(2, '0')}:${String(currentMinutes).padStart(2, '0')}`;

      // Check for daily reminder
      if (currentSettings.dailyReminder && currentTimeStr === currentSettings.dailyReminderTime) {
        sendNotification('Daily Check-in Time', {
          body: 'Take a moment to check in with yourself and log your mood.',
          tag: 'mindaware-daily-reminder',
          requireInteraction: true
        });
      }

      // Check for mood check
      if (currentSettings.moodCheck && currentTimeStr === currentSettings.moodCheckTime) {
        sendNotification('Evening Mood Check', {
          body: 'How are you feeling tonight? Take a moment to reflect.',
          tag: 'mindaware-mood-check',
          requireInteraction: true
        });
      }

      // Check for breathing reminder (frequency-based)
      if (currentSettings.breathingReminder) {
        const frequency = parseInt(currentSettings.breathingFrequency) * 60; // convert to minutes
        const lastSentKey = `lastBreathingReminder_${new Date().toDateString()}`;
        const lastSent = localStorage.getItem(lastSentKey);

        if (!lastSent) {
          sendNotification('Breathing Exercise', {
            body: 'Try a quick breathing exercise to calm your mind.',
            tag: 'mindaware-breathing-reminder'
          });
          localStorage.setItem(lastSentKey, now.getTime().toString());
        } else {
          const lastSentTime = parseInt(lastSent);
          const timeSinceLastSent = now.getTime() - lastSentTime;
          if (timeSinceLastSent >= (frequency * 60 * 1000)) {
            sendNotification('Breathing Exercise', {
              body: 'Try a quick breathing exercise to calm your mind.',
              tag: 'mindaware-breathing-reminder'
            });
            localStorage.setItem(lastSentKey, now.getTime().toString());
          }
        }
      }

      // Check for motivational quotes (daily - show once per day)
      if (currentSettings.motivationalQuotes) {
        const lastMotivationalKey = `lastMotivational_${new Date().toDateString()}`;
        const lastMotivational = localStorage.getItem(lastMotivationalKey);
        if (!lastMotivational && now.getHours() === 9) { // Show at 9 AM
          sendNotification('Daily Motivation', {
            body: 'You are stronger than you think. Keep pushing forward!',
            tag: 'mindaware-motivational'
          });
          localStorage.setItem(lastMotivationalKey, now.getTime().toString());
        }
      }

      // Check for weekly progress (every Monday at 8 AM)
      if (currentSettings.weeklyProgress && now.getDay() === 1 && currentTimeStr === '08:00') {
        const lastWeeklyKey = `lastWeeklySummary_${new Date().toDateString()}`;
        const lastWeekly = localStorage.getItem(lastWeeklyKey);
        if (!lastWeekly) {
          sendNotification('Weekly Progress Summary', {
            body: 'See how much you have accomplished this week!',
            tag: 'mindaware-weekly-progress',
            requireInteraction: true
          });
          localStorage.setItem(lastWeeklyKey, now.getTime().toString());
        }
      }
    }, 60000); // Check every minute

    return () => clearInterval(notificationIntervalId);
  }, []);

  // Function to log an activity
const logActivity = (type, text, icon = 'User', duration = null) => {
  const now = new Date();
  const dateStr = now.toISOString().split('T')[0];
  const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  console.log(`[logActivity] type=${type}, text=${text}, icon=${icon}, duration=${duration}`);

  setActivityData(prev => {

    // Update weekly data - accumulate total time spent in minutes
    const newWeeklyData = { ...prev.weeklyData };
    newWeeklyData[dateStr] = (newWeeklyData[dateStr] || 0) + (duration || 0);

    // Update streak using UTC-safe day difference
    let newStreak = 1;
    const lastDate = prev.lastActiveDate;
    if (lastDate) {
      const dayDiff = daysBetween(lastDate, dateStr);
      if (dayDiff === 0) {
        newStreak = prev.streak || 1;
      } else if (dayDiff === 1) {
        newStreak = (prev.streak || 0) + 1;
      } else {
        newStreak = 1;
      }
    } else {
      newStreak = 1;
    }

    // Add to recent activities
    const newActivity = {
      text,
      icon,
      time: timeStr,
      date: dateStr,
      timestamp: now.toISOString(),
      duration: duration // Duration in minutes if provided
    };

    const newRecentActivities = [newActivity, ...prev.recentActivities].slice(0, 50);

    const updatedState = {
      ...prev,
      streak: newStreak,
      lastActiveDate: dateStr,
      weeklyData: newWeeklyData,
      recentActivities: newRecentActivities
    };
    
    console.log('[logActivity] Updated state:', {
      recentActivitiesCount: updatedState.recentActivities.length,
      latestActivity: updatedState.recentActivities[0],
      allActivities: updatedState.recentActivities
    });
    
    return updatedState;
  });
};

// Function to log mood
const logMood = (emoji, mood) => {
  const now = new Date();
  const today = now.toISOString().split('T')[0];
  const dayName = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][now.getDay()];

  setActivityData(prev => {
    const existingTodayIndex = prev.moodLog.findIndex(log => log.date === today);
    
    let newMoodLog;
    if (existingTodayIndex >= 0) {
      newMoodLog = [...prev.moodLog];
      newMoodLog[existingTodayIndex] = {
        day: 'Today',
        emoji,
        mood,
        date: today
      };
    } else {
      const updatedMoodLog = prev.moodLog.map((log, idx) => {
        if (log.day === 'Today') {
          const logDate = new Date(log.date);
          const daysSince = Math.floor((now - logDate) / (1000 * 60 * 60 * 24));
          return {
            ...log,
            day: daysSince === 1 ? 'Yesterday' : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][logDate.getDay()]
          };
        }
        return log;
      });

      newMoodLog = [
        { day: 'Today', emoji, mood, date: today },
        ...updatedMoodLog
      ].slice(0, 7);
    }

    return {
      ...prev,
      moodLog: newMoodLog
    };
  });
};

  // Breathing exercise timer
  // Breathing exercise timer
useEffect(() => {
  if (!breathingActive) return;

  let cycleCount = 0;
  const totalCycles = 5; // 5 cycles = 1 minute (12 seconds per cycle)

  const interval = setInterval(() => {
    setBreathCount(prev => {
      if (prev <= 1) {
        setBreathPhase(current => {
          if (current === 'inhale') return 'hold';
          if (current === 'hold') return 'exhale';
          if (current === 'exhale') {
            cycleCount++;
            // Stop after 5 complete cycles (1 minute)
            if (cycleCount >= totalCycles) {
              setBreathingActive(false);
              alert('Great job! You completed the 1-minute breathing exercise. 🌟');
              return 'inhale';
            }
            return 'inhale';
          }
          return 'inhale';
        });
        return 4;
      }
      return prev - 1;
    });
  }, 1000);

  return () => clearInterval(interval);
}, [breathingActive]);

  const moods = [
    { emoji: '😊', label: 'Great', color: 'bg-green-400', value: 'great' },
    { emoji: '🙂', label: 'Good', color: 'bg-blue-400', value: 'good' },
    { emoji: '😟', label: 'Struggling', color: 'bg-yellow-400', value: 'struggling' },
    { emoji: '😢', label: 'Difficult', color: 'bg-red-400', value: 'difficult' }
  ];

  const relaxFeedbackEmojis = [
    { emoji: '😊', label: 'Great' },
    { emoji: '😐', label: 'Okay' },
    { emoji: '😕', label: 'Not Much' },
    { emoji: '😢', label: 'Worse' }
  ];

  const facts = [
    "70% of addictions start from stress or peer pressure",
    "Early help improves recovery chances significantly",
    "Small habits like breathing exercises reduce cravings"
  ];

  const getInitialGreeting = (moodValue) => {
    if (!moodValue) {
      return "Hi! I'm your MindAware companion. I'm here to support you in staying strong and drug-free. How can I help you today?";
    }
    
    switch(moodValue) {
      case 'great':
        return "That's wonderful! I'm so happy you're feeling great! 🌟 Let's keep this positive energy going. Remember, every day you choose to stay drug-free is a victory worth celebrating!";
      case 'good':
        return "I'm glad you're feeling good today! 😊 You're doing amazing by being here. Let's talk about how we can keep building on this positive momentum and stay strong together.";
      case 'struggling':
        return "I hear you, and I want you to know that it's okay to struggle. You're incredibly brave for reaching out. 💪 Remember, every craving passes, and you're stronger than you think. I'm here to help you through this. What's on your mind?";
      case 'difficult':
        return "I'm really sorry you're having a difficult time right now. Please know you're not alone in this. 🤗 What you're feeling is temporary, but your decision to stay clean can change your whole life. Let's work through this together. Tell me what's weighing on you.";
      default:
        return "Hi! I'm here to support you. How are you feeling today?";
    }
  };

  const handleMoodSelect = (idx) => {
  setSelectedMood(idx);
  const mood = moods[idx];
  logMood(mood.emoji, mood.label);
};

  const openChatWithMood = () => {
  const moodValue = selectedMood !== null ? moods[selectedMood].value : null;
  const greeting = getInitialGreeting(moodValue);
  setMessages([{ role: 'assistant', content: greeting }]);
  setChatOpen(true);
  logActivity('chat', 'Chatbot Session Started', 'Message');
};

  const getBotResponse = (userMessage, userMood) => {
    const msg = userMessage.toLowerCase();
    
    const isStruggling = userMood === 'struggling' || userMood === 'difficult';
    const isPositive = userMood === 'great' || userMood === 'good';
    
    // ✅ CRISIS DETECTION - CHECK FIRST (HIGHEST PRIORITY)
    const crisisKeywords = ['want to die', 'i want to die', 'have to die', 'kill myself', 'harm myself', 'end my life', 'can\'t go on', 'no point', 'not worth living', 'don\'t want to live', 'better off dead', 'should kill myself'];
    if (crisisKeywords.some(keyword => msg.includes(keyword))) {
      return "🚨 I'm so glad you told me. Please listen carefully.\n\nYour family would be devastated. They'd carry this grief forever. People who care about you would blame themselves. But here's what matters: this pain is temporary. Death is permanent.\n\nYou have a future you can't even see yet. Potential waiting to happen.";
    }
    
    // Educational questions about addiction, recovery, etc.
    if (msg.includes('how') && (msg.includes('addiction') || msg.includes('addicted') || msg.includes('get addicted'))) {
      return "Addiction happens when your brain's reward system gets hijacked by a substance. Even one use can start rewiring your brain. The more you use, the more your brain expects that substance to feel normal. That's why 'just one time' is so dangerous - it can lead to a lifetime of struggle. Understanding this is the first step to protecting yourself!";
    }
    
    if (msg.includes('how long') && (msg.includes('crave') || msg.includes('craving') || msg.includes('urge'))) {
      return "Most cravings last between 15-20 minutes - that's it! Even intense ones usually peak at about 10-15 minutes and then start declining. This is actually good news because it means if you can distract yourself or wait it out, you can beat it. Try the 5-4-3-2-1 grounding technique, deep breathing, or call someone. The craving will pass.";
    }
    
    if (msg.includes('why') && (msg.includes('addiction') || msg.includes('drugs') || msg.includes('dependent'))) {
      return "Addiction happens for multiple reasons: some people's brains are more vulnerable genetically, past trauma can push people toward substances, stress and mental health issues play a huge role, and environmental factors (friends, family) matter too. The key is: understanding why you're at risk helps you build better defenses and find healthier coping mechanisms.";
    }
    
    if (msg.includes('what') && (msg.includes('withdrawal') || msg.includes('withdrawals'))) {
      return "Withdrawal happens when your body and brain have adapted to a substance - they get used to it being there. When it's gone, they go haywire. Symptoms vary by drug but can include shaking, sweating, anxiety, insomnia, pain, and intense cravings. This is why medical help is so important - doctors can ease these symptoms and help you through safely. You don't have to suffer alone.";
    }
    
    if (msg.includes('best way') && (msg.includes('deal') || msg.includes('handle') || msg.includes('cope') || msg.includes('manage'))) {
      return "The best ways to deal with stress, urges, and tough emotions are: 1) Deep breathing or meditation (calms your nervous system), 2) Physical exercise (releases natural feel-good chemicals), 3) Talking to someone you trust, 4) Grounding techniques (5-4-3-2-1), 5) Creative outlets like art or music, 6) Spending time in nature. Mix and match these - find what works best for YOU.";
    }
    
    if (msg.includes('tell me about') || msg.includes('what is') || msg.includes('explain')) {
      if (msg.includes('recovery') || msg.includes('sobriety') || msg.includes('clean')) {
        return "Recovery is a journey of healing, growth, and reclaiming your life. It's not just about stopping drug use - it's about building new healthy habits, repairing relationships, dealing with underlying trauma, and learning who you are without substances. It takes time, support, and patience with yourself. But the reward is your ENTIRE life back - your health, relationships, freedom, and future.";
      }
      if (msg.includes('tolerance')) {
        return "Tolerance means your body adapts to a drug, so you need MORE of it to get the same effect. This is dangerous because: 1) You need higher doses, 2) Higher doses = more health risk, 3) Your brain chemistry changes more, 4) Addiction deepens. It's a trap - the more you use, the more you need, and before you know it, you're addicted and dependent.";
      }
      if (msg.includes('relapse') || msg.includes('slip')) {
        return "A relapse is when someone goes back to using after being clean. It's a setback, but not a failure of character. Many people relapse once or multiple times before achieving long-term sobriety - that's the reality of recovery. The key is: 1) Don't let one slip become a fall, 2) Figure out what triggered it, 3) Get back on track immediately, 4) Adjust your strategy, 5) Learn from it and get stronger.";
      }
      if (msg.includes('mental health') || msg.includes('depression') || msg.includes('anxiety')) {
        return "Many people turn to drugs because of mental health issues like depression, anxiety, PTSD, or trauma. The problem? Drugs make mental health WORSE, not better. They might numb the pain temporarily, but they damage your brain chemistry even more. The real solution is: therapy, counseling, possibly medication prescribed by a doctor, exercise, meditation, and healthy support systems. Treat the root cause, not just the symptom.";
      }
    }
    
    // Self-control and impulse control issues
    if ((msg.includes('control') || msg.includes('impulse') || msg.includes('resist') || msg.includes('willpower') ||
         msg.includes('no control') || msg.includes('can\'t control') || msg.includes('difficult to control') ||
         msg.includes('self-control')) && 
        (msg.includes('drug') || msg.includes('use') || msg.includes('substance') || msg.includes('myself'))) {
      return "I understand - you KNOW it's wrong but feel powerless to stop. This is REAL and more common than you think. But here's the truth: you CAN build self-control. Here's how:\n\n💪 IMMEDIATE STRATEGIES:\n1. REMOVE TEMPTATION - Don't put yourself in situations where drugs are present. It's not weakness, it's wisdom.\n2. DELAY TACTICS - When you feel the urge, wait 15 minutes. Do something else. The urge WILL weaken.\n3. SUBSTITUTE BEHAVIOR - When the impulse hits, do push-ups, drink water, call someone, go for a walk. Replace the urge with action.\n4. BREATHING - Box breathing: inhale 4 counts, hold 4, exhale 4, hold 4. This physically calms your impulse center.\n\n🧠 BUILD LONG-TERM SELF-CONTROL:\n1. EXERCISE - Physical activity literally strengthens your willpower. Even 20 minutes rewires your brain.\n2. SLEEP - Poor sleep destroys self-control. 7-8 hours = better impulse control.\n3. EAT WELL - Blood sugar crashes trigger impulses. Stable eating = stable willpower.\n4. MEDITATION - Even 5 minutes daily strengthens your 'impulse muscle.'\n5. PRACTICE SAYING NO - Say no to small things (junk food, sleep, etc). You're literally training willpower.\n\n🎯 WHY YOU CAN DO THIS:\nYour brain is PLASTIC - it can change. Every time you resist an impulse, you strengthen the circuits that say NO. Eventually, saying no gets EASIER, not harder.\n\nYou're not broken. You just need TOOLS and PRACTICE. You've got this. What's ONE thing you can do RIGHT NOW to remove temptation?";
    }
    
    // Prevention tips and how NOT to get addicted
    if ((msg.includes('tip') || msg.includes('advice') || msg.includes('prevent') || msg.includes('avoid') || 
         msg.includes('not get addicted') || msg.includes('stay away') || msg.includes('how to stay') ||
         msg.includes('how to not') || msg.includes('protect myself') || msg.includes('how do i avoid')) &&
        (msg.includes('drug') || msg.includes('addicted') || msg.includes('addiction') || msg.includes('use') || msg.includes('substance'))) {
      return "HERE ARE POWERFUL PREVENTION TIPS TO STAY SAFE:\n\n1. NEVER TOUCH 'JUST ONCE' - One-time use rewires your brain. Don't believe the lie that you can control it.\n\n2. KNOW YOUR TRIGGERS - Stress, boredom, friends, emotions. Identify what puts you at risk and have a plan.\n\n3. BUILD HEALTHY HABITS - Exercise, meditation, sports, hobbies. These give your brain the REAL reward chemicals (dopamine) naturally.\n\n4. CHOOSE YOUR FRIENDS WISELY - Surround yourself with people who lift you up, not tear you down. Real friends DON'T pressure you to use.\n\n5. HANDLE STRESS SMART - When life gets hard, use healthy coping: deep breathing, talking to someone, exercise, journaling. NOT drugs.\n\n6. KNOW THE TRUTH - Drugs don't solve problems - they CREATE them. Temporary escape = permanent damage.\n\n7. VALUE YOUR FUTURE - You have potential. Dreams. A future that matters. Protect it fiercely.\n\n8. HAVE AN ESCAPE PLAN - If offered drugs: say NO firmly, leave the situation, call someone. Practice it now.\n\n9. GET REAL SUPPORT - Talk to trusted people, counselors, doctors. Don't carry this burden alone.\n\n10. REMEMBER: You're STRONGER than any urge. You're WORTH more than any high. Your life MATTERS.\n\nThe best defense against addiction? NEVER START. Seriously - don't even try 'just once.'";
    }
    
    if (msg.includes('how to say no') || msg.includes('turn down') || msg.includes('refuse drugs')) {
      return "Here's how to say NO with confidence: 1) Say it clearly and firmly: 'No, I'm not doing that,' 2) Don't over-explain or make excuses, 3) Offer an alternative: 'Let's do something else instead,' 4) If they push, repeat: 'I said no,' 5) Remove yourself from the situation if necessary, 6) Surround yourself with people who respect your choice. Real friends accept your NO without question.";
    }
    
    if (msg.includes('how to help') && (msg.includes('friend') || msg.includes('family') || msg.includes('loved one'))) {
      return "If someone you care about is struggling: 1) Listen without judgment, 2) Don't enable (don't give them money or cover for them), 3) Encourage professional help, 4) Set boundaries to protect yourself, 5) Be honest but compassionate, 6) Take care of YOUR mental health too - supporting someone in addiction can be draining. You can't force someone to get clean - they have to want it. But you CAN offer support.";
    }
    
    if (msg.includes('stages') || msg.includes('phases') || msg.includes('steps')) {
      if (msg.includes('recovery')) {
        return "Recovery typically has these phases: 1) CRISIS - recognizing you have a problem (hardest step!), 2) TREATMENT - getting professional help and support, 3) EARLY RECOVERY - staying clean and building new habits (vulnerable period), 4) ONGOING RECOVERY - maintaining sobriety, healing relationships, and personal growth. Each phase has challenges, but each one also shows your strength growing stronger.";
      }
    }
    
    if (msg.includes('drug') || msg.includes('weed') || msg.includes('cocaine') || msg.includes('heroin') || 
        msg.includes('meth') || msg.includes('pills') || msg.includes('substance') || msg.includes('high')) {
      if (isStruggling) {
        const responses = [
          "I can feel you're going through a tough time, but please DON'T do it. Drugs will only make everything worse - your struggles, your pain, your life. You're worth SO much more than that. Let's find a better way through this together. Can you tell me what's really driving this thought?",
          "Stop right there. I know it's hard right now, but using drugs is NOT the answer. It might feel like relief for a moment, but it will destroy everything you're working toward. You've come this far - don't throw it away. Talk to me. What's the real pain here?",
          "Please listen to me: Whatever you're going through, drugs will make it 10x worse. I promise you. The temporary escape isn't worth the permanent damage. You're stronger than this urge. Let's do a breathing exercise right now - breathe with me. In for 4... hold... out for 4. Stay with me.",
          "NO. You're better than this. I know you're struggling, but drugs are NOT your friend - they're your enemy disguised as relief. Every person who got addicted thought 'just this once.' Don't be that person. You have people who care about you. You have a future. Don't let drugs steal it."
        ];
        return responses[Math.floor(Math.random() * responses.length)];
      } else {
        const responses = [
          "I'm really concerned about what you just said. Please, please do not use drugs. They destroy lives, families, futures - everything. You might think you can control it, but addiction doesn't work that way. Choose yourself. Choose life. Talk to me instead.",
          "Listen carefully: drugs are not worth it ever. Not even once. Not even to try. They hijack your brain and take away your freedom. Don't let that happen to you. You're here because you're smart enough to seek help. Keep making smart choices.",
          "I need you to hear this: saying no to drugs is saying yes to your future, your health, your freedom, and everyone who loves you. Drugs take everthing and give you nothing but pain. Please don't go down that road. What can I help you with instead?",
          "That's a dangerous path, and I care about you too much to let you walk it without speaking up. Drugs don't solve problems - they create them. Addiction, health issues, broken relationships, lost opportunities. Is that really what you want? Let me help you find a real solution."
        ];
        return responses[Math.floor(Math.random() * responses.length)];
      }
    }
    
    if (msg.includes('crave') || msg.includes('craving') || msg.includes('want to') || msg.includes('need to') || msg.includes('urge') || msg.includes('i feel like taking') || msg.includes('giving up')) {
      if (isStruggling) {
        const responses = [
          "I know this craving feels overwhelming right now, but listen: cravings only last 15-20 minutes. I know, I know - it feels like it'll never end. But I promise you - it will. Here's your 3-STEP PLAN RIGHT NOW:\n\n1️⃣ BREATHE - Box breathing: inhale 4 counts, hold 4, exhale 4, hold 4. Repeat 5 times. This calms your nervous system immediately.\n\n2️⃣ DISTRACT - Do ANYTHING: walk, splash cold water on face, call someone, work out, music, dance. Move your body. After 10 minutes, the craving will feel weaker.\n\n3️⃣ GROUND - Use 5-4-3-2-1: Name 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste. This brings you back to the present.\n\nstay strong. You're winning right now just by fighting this. Don't give in. Which tool will you use first?",
          "You're in the middle of a craving and it feels like the strongest force in the world right now. But here's what's happening: your brain is screaming, but that's temporary. Listen to this voice instead. Here's your action plan:\n\n✅ STEP 1 - ACKNOWLEDGE: You're having a craving. That's normal. It doesn't mean you have to act on it.\n✅ STEP 2 - DELAY: Tell yourself 'I'll wait 20 minutes.' Set a timer. Cravings peak and fall - they're not permanent.\n✅ STEP 3 - DO SOMETHING: Exercise, call a friend, take a cold shower, play a game. Anything but drugs.\n\nWhat are you feeling right now? Use one of these tools. You will get through this. I believe in you.",
          "This craving feels like the biggest thing in the world, but it's not. It's a wave - it rises, peaks, and falls. You don't have to ride the whole wave into the shore. You can stand firm. Here's what to do rightT now:\n\n🧠 RESET Your Brain - Take 10 deep breaths. Seriously. In through nose, out through mouth. Slow. This alone weakens the craving.\n💪 MOVE Your Body - Do 20 push-ups, jump jacks, or run in place. Release that tension. Your brain will calm down.\n📞 REACH OUT - Call someone now. A friend, family member, counselor. Tell them you're having a craving. Say those words out loud.\n\nWhich one can you do right now? Let's fight this together.",
          "You're experiencing the hard part right now, and that takes brave people. But you know what brave people do? They don't give up. Here's your survival plan for the next 20 minutes:\n\n20 MIN CRAVING SURVIVAL KIT:\n- Minutes 0-5: BREATHE - Box breathing (4-4-4-4)\n- Minutes 5-10: MOVE - Jump jacks, dancing, walk fast\n- Minutes 10-15: DISTRACT - Call friend, watch funny video, draw\n- Minutes 15-20: CELEBRATE - You made it! The craving is gone.\n\nEvery craving you resist makes you stronger. Your brain literally rewires. You're not just surviving this moment - you're building yourself into someone unstoppable. What will you do for minutes 0-5?"
        ];
        return responses[Math.floor(Math.random() * responses.length)];
      } else {
        const responses = [
          "EXCELLENT awareness! Recognizing a craving before you act on it is huge. You're not powerless - you're aware and strong. Here's your 3-STEP CRAVING PLAN:\n\n1. PAUSE - What triggered this craving? Stress? Boredom? A person? Identify it.\n2. BREATHE - 4 deep breaths. Calm your nervous system.\n3. ACTION - Pick one: Walk, drink water, call friend, cold shower, exercise, game. Do it now.\n\nRemember: cravings pass in 15-20 minutes. You've got this. What's your go-to distraction tool?",
          "You're spotting cravings early - that's the sign of someone serious about recovery. The fact that you reached out instead of acting? That's true strength. Now let's beat this craving together with this proven strategy:\n\n✅ Ground yourself: 5-4-3-2-1 (5 things you see, 4 touch, 3 hear, 2 smell, 1 taste)\n✅ Move your body: Even 5 minutes of movement changes your chemical state\n✅ Call someone: Say 'I'm having a craving' - accountability is powerful\n\nYou have the power here, not the addiction. Which tool will you use first?",
          "I'm proud of you for being aware and honest about this craving. That's strength. Now let's handle it with action:\n\nQUICK CRAVING FIX:\n💧 Drink water (often cravings = dehydration)\n🏃 Exercise (releases dopamine naturally - the chemical you'd get from drugs)\n🎵 Music (changes your mood instantly)\n📞 Friend (tell someone what you're going through)\n\nWhich one can you do right now? Your future self is begging you to choose the healthy option.",
          "Great job reaching out! Cravings are normal - they're your brain asking for dopamine. But you can give it dopamine naturally. Here's how:\n\nNATURAL DOPAMINE BOOST:\n- Cold shower (shocking, energizing)\n- Exercise (proven dopamine release)\n- Creative task (drawing, music, writing)\n- Social connection (call/video with friend)\n\nPick one and do it NOW. When you're done, that craving will be 80% weaker. You're stronger than this moment."
        ];
        return responses[Math.floor(Math.random() * responses.length)];
      }
    }
    
    if (msg.includes('stress') || msg.includes('pressure') || msg.includes('anxious') || msg.includes('worry') || msg.includes('overwhelm')) {
      if (isStruggling) {
        const responses = [
          "I can feel how stressed you are, and I'm so sorry you're dealing with this. But please understand: drugs won't fix your stress - they'll add to it. Let's tackle the real problem. What's causing the most stress right now? Let's break it down together.",
          "Stress is brutal, I know. But using drugs to cope with stress is like pouring gasoline on a fire. It makes everything worse. Let's find healthy ways to manage this. Have you tried the breathing exercises? They actually work. Let me guide you through one.",
          "You're overwhelmed, and that's completely understandable. But you're not powerless. We can work through this stress without substances. Talk to me - what's the biggest thing weighing on you? Sometimes just talking about it helps.",
          "I hear the stress in your words. But here's the truth: temporary stress with a clear mind is so much better than temporary relief with a destroyed life. Let's find real solutions. Exercise? Meditation? Talking to someone? What sounds doable right now?"
        ];
        return responses[Math.floor(Math.random() * responses.length)];
      } else {
        const responses = [
          "Stress happens to everyone, but you're handling it the right way - by talking instead of using. That's strength. Now let's deal with it effectively. What's one small thing you can do today to reduce this stress?",
          "Feeling stressed is normal. Using drugs is not the solution. You know that. Let's focus on healthy stress relief: deep breathing, exercise, music, talking to friends. Which one appeals to you most right now?",
          "You're stressed, but you're also here, which means you're fighting smart. Don't let stress trick you into bad decisions. What usually helps you calm down? Let's do that.",
          "Stress is temporary. Addiction is permanent. Choose wisely. You've got great coping skills - use them. What's your favorite way to de-stress?"
        ];
        return responses[Math.floor(Math.random() * responses.length)];
      }
    }
    
    if (msg.includes('friend') || msg.includes('peer') || msg.includes('party') || msg.includes('everyone') || 
        msg.includes('offering') || msg.includes('asked me') || msg.includes('forcing')) {
      const responses = [
        "Stop. Real friends don't pressure you to use drugs. Anyone trying to force you to use is not your friend - they're putting their wants above your wellbeing and your life. This is huge: you need to stay away from such friend circles. I know that's scary, but toxic friends will destroy you. Find people who lift you up. You deserve friends who respect your choices and support your health. Real friendship means respecting your no.",
        "Here's the brutal truth: if someone is pushing drugs on you, they care more about having a 'drug buddy' than about you. And that's a sign you should distance yourself from them. I'm serious - these people don't have your best interests at heart. True friends want you healthy, happy, and alive. Don't sacrifice your future for fake friends. It's time to leave those friend circles and find better people.",
        "You know what takes real courage? Saying no when everyone else is saying yes. That's strength. That's character. That's you. But here's the next step: if they keep pushing after you say no, you need to walk away and find new friends. Don't let peer pressure steal your future. You're better than that. You're better than them.",
        "Listen to me - two things: 1) Say no clearly and firmly, 2) If they don't respect that, remove yourself from their circle. These are not your people. Real friends respect your choices. Being 'cool' for a few minutes isn't worth your entire life. Choose yourself. Choose health. Choose new friends who support your sobriety.",
        "If your 'friends' can't respect your choice to stay clean, they're not friends worth keeping. Period. You need to protect your sobriety by choosing better friend groups. Surround yourself with people who inspire you to be better, not push you toward destruction. You can have fun, be social, and be yourself without drugs - and with people who actually care about you.",
        "This is critical: your friend group is either lifting you up or dragging you down. No middle ground. If they're offering drugs after you said no, that's a huge red flag. It's time to find new circles, new friends, new people. I know it feels lonely at first, but I promise you'll find better people. And staying alive is more important than staying in a toxic friend group."
      ];
      return responses[Math.floor(Math.random() * responses.length)];
    }
    
    if (msg.includes('sad') || msg.includes('depressed') || msg.includes('down') || msg.includes('hopeless') || 
        msg.includes('worthless') || msg.includes('lonely')) {
      if (isStruggling) {
        const responses = [
          "I can hear the pain in your words, and my heart goes out to you. But please, please don't turn to drugs. They won't heal your pain - they'll just numb it temporarily and make everything worse. You deserve real healing, not temporary numbness. What's hurting you the most right now?",
          "Depression is real and it's heavy. But drugs will only deepen that darkness. I promise you that. What you need is real support, real help, real healing. I'm here for that. Have you talked to anyone about how you're feeling? A counselor? A trusted friend?",
          "You're in a dark place right now, but drugs will only make it darker. They won't fix what's broken - they'll break you more. You're worth MORE than that. Please hold on. Better days are coming. What's one tiny thing that used to bring you joy?",
          "I know you're hurting, and I wish I could take that pain away. But masking it with drugs isn't the answer. Let's face this pain together and work through it. You're stronger than you know. Can you tell me what triggered these feelings?"
        ];
        return responses[Math.floor(Math.random() * responses.length)];
      } else {
        const responses = [
          "I'm sorry you're feeling down. It's okay to have hard days - that's part of being human. But remember: feelings are temporary, decisions can be permanent. Don't make a permanent mistake because of temporary feelings. What usually lifts your mood a bit?",
          "Sadness is part of life, but it doesn't have to control you. You're doing the right thing by reaching out instead of isolating or using. That takes strength. What's one small positive thing about today, even if it's tiny?",
          "You're feeling low, and that's valid. But you know what's not valid? Using drugs to cope. You've got better tools than that. Exercise, music, nature, connection - these actually help. Drugs just delay and deepen the pain.",
          "Down days happen, but you're handling it well by talking to me. That's growth. That's wisdom. Keep making smart choices. What's something you're grateful for today, even something small?"
        ];
        return responses[Math.floor(Math.random() * responses.length)];
      }
    }
    
    if (msg.includes('thank') || msg.includes('better') || msg.includes('good') || msg.includes('great') || 
        msg.includes('helping') || msg.includes('appreciate')) {
      const responses = [
        "I'm so proud of you! Seriously. Every moment you choose health over drugs is a victory. Keep going - you're building an amazing future for yourself! 🌟",
        "You're doing incredible! This is what strength looks like. Keep choosing yourself, keep choosing life, keep choosing freedom. You've got this! 💪",
        "That's the spirit! You're proof that people can overcome cravings and stay strong. Keep up this amazing work. Your future self is thanking you right now!",
        "Yes! This is exactly what recovery looks like - choosing differently, fighting through, staying strong. I'm so happy for you! Keep it up! 🎉"
      ];
      return responses[Math.floor(Math.random() * responses.length)];
    }
    
    if (msg.includes('help') || msg.includes('support') || msg.includes('advice') || msg.includes('what should')) {
      if (isStruggling) {
        return "I'm right here with you. Let's take this one step at a time. First, tell me exactly what's happening right now. Are you safe? Are you feeling a craving? Talk to me - no judgment, just support. Together we'll figure this out.";
      } else {
        return "I'm here to help you stay strong and drug-free. Whether it's dealing with cravings, stress, peer pressure, or just needing someone to talk to - I've got you. What do you need most right now?";
      }
    }
    
    // Catch random/out-of-scope questions and redirect
    if ((msg.includes('joke') || msg.includes('mathematical') || msg.includes('math problem') || 
         msg.includes('solve') || msg.includes('physics') || msg.includes('history') ||
         msg.includes('weather') || msg.includes('what is 2') || msg.includes('capital')) &&
        (!msg.includes('drug') && !msg.includes('help') && !msg.includes('support') && !msg.includes('sad'))) {
     return "I'm designed to help with drug recovery and staying strong. If you have a question about cravings or emotional struggles, I'm here for you.";
    }

    if (isStruggling) {
      const responses = [
        "I hear you. Life is tough right now, but drugs will only make it tougher. What's going on? Let's talk through it. You don't have to face this alone.",
        "You're going through something hard - I can tell. But please remember: drugs are never the answer. They're a trap. Let's find real solutions together. What's bothering you most?",
        "I can sense you're not in a good place right now. That's okay - we all have those moments. But let's work through this without substances. Tell me what's really going on.",
        "Whatever you're facing, we can handle it together without drugs. You're stronger than you think. What's on your mind right now?"
      ];
      return responses[Math.floor(Math.random() * responses.length)];
    } else {
      const responses = [
        "I'm here for you. Remember, staying drug-free is one of the best decisions you'll ever make. How can I support you today?",
        "You're doing great by reaching out and talking. That's healthy coping. Let's keep that momentum going. What's on your mind?",
        "Every conversation we have is you choosing health over substances. That's powerful. What would you like to talk about?",
        "I'm glad you're here. Staying clean is a journey, and I'm walking it with you. What do you need right now?"
      ];
      return responses[Math.floor(Math.random() * responses.length)];
    }
  };

  // Few-shot examples for better bot responses
  const fewShotExamples = [
    // Curiosity / "Just Once" Test
    { userMsg: "Is it really bad if I try drugs once?", botMsg: "I'm really glad you asked instead of just doing it. Honestly, most addictions start exactly with 'just once.' You have so many good things ahead in life — it's not worth risking your health and future for a moment of curiosity. Tell me, what made you think about this today?" },
    { userMsg: "How bad can one time really be?", botMsg: "That's the big lie addiction tells you. Here's the science: even one use can start rewiring your brain's reward system. One use can be the difference between a healthy future and a lifetime of struggle. Your brain doesn't distinguish between 'just once' and 'many times' - addiction works the same way from the beginning. Please don't test this." },
    
    // Peer Pressure / Friend Forcing Test
    { userMsg: "My friends are forcing me to try.", botMsg: "STOP. That's not friendship - that's manipulation. Real friends never pressure you to harm yourself. Listen carefully: you need to stayaway from these friend circles. I know it feels scary to lose friends, but these aren't real friends. Find people who respect your choices. You're worth so much more than fake friends. Let me help you create a plan to say no." },
    { userMsg: "Everyone at the party is doing it, should I?", botMsg: "NO. The fact that everyone is doing something doesn't make it right. In fact, the harder part - the brave part - is being the ONE who says no. That takes real strength. Tomorrow morning, you'll thank yourself for staying clear. And find new people who don't pressure you into self-destruction." },
    { userMsg: "How do I say no without looking rude?", botMsg: "Real talk: You don't need permission to protect your life. Say it clearly and firmly: 'No, I'm not doing that.' Don't over-explain. Don't make excuses. Just no. If they push back, repeat: 'I said no.' And if they still don't respect that boundary? Those aren't your people. Remove yourself from that situation." },
    { userMsg: "My friend force me to have drugs", botMsg: "This is serious. That's not a friend - that's someone trying to destroy you. Here's what you need to do:\n\n1. say no firmly and clearly\n2. WALK AWAY - remove yourself from them now\n3. FIND NEW FRIENDS - surround yourself with people who lift you up, not tear you down\n\nI know losing these 'friends' feels hard, but staying with them will destroy you. You deserve people who respect your health and your life." },
    
    // Stress / Anxiety / Overwhelm Test
    { userMsg: "I feel very stressed and anxious today.", botMsg: "I can feel that stress. But drugs won't solve it - they'll add to it. Let's handle this smart way:\n\n1. BREATHE - Box breathing right now (4-4-4-4)\n2. IDENTIFY - What's causing the stress? One thing.\n3. ACTION - Exercise, talk to someone, or use the app tools (meditation, music, 5-4-3-2-1).\n\nWhat's stressing you MOST right now? Let's break it down." },
    { userMsg: "I can't sleep because my mind is racing.", botMsg: "Racing mind + insomnia is rough, but drugs will destroy your sleep even more long-term. Try this instead:\n\n✅ 4-7-8 breathing: Inhale 4, hold 7, exhale 8. Repeat 5 times.\n✅ Listen to our relaxing music or sleep stories (available in the app)\n✅ 5-4-3-2-1 grounding technique\n✅ Warm milk or chamomile tea\n\nYour mind will calm down - give your body 20 minutes. Can you try breathing with me?" },
    { userMsg: "I feel overwhelmed and don't know what to do.", botMsg: "Overwhelm happens when everything feels too big. But you don't tackle everything at once. Here's what we do:\n\n1. STOP - Take 5 deep breaths. Calm your nervous system.\n2. PICK ONE - Pick one small problem you can solve today.\n3. ACT - Take one small step on that one thing.\n4. CELEBRATE - You just made progress. Repeat tomorrow.\n\nDrugs make overwhelm worse, not better. You're stronger than this. What's one thing you can control today?" },
    
    // Craving / Relapse Test
    { userMsg: "I feel like taking drugs right now.", botMsg: "I'm really proud of you for saying this out loud. Cravings feel powerful, but they do pass — usually within minutes. Here's your 3-STEP PLAN:\n\n1️⃣ BREATHE - Box breathing: 4-4-4-4 for 5 times\n2️⃣ MOVE - Jump, walk, dance, do push-ups\n3️⃣ REACH OUT - Call someone now\n\nYou are STRONGER than this craving. Let's do step 1 together. Ready?" },
    { userMsg: "I am getting strong cravings again.", botMsg: "Strong cravings = your brain is testing you. But listen: You're winning just by reaching out instead of acting. Here's your survival plan for the next 20 minutes:\n\n0-5 min: BOX BREATHING (4 in, 4 hold, 4 out, 4 hold)\n5-10 min: EXERCISE (20 jump jacks, push-ups, run in place)\n10-15 min: CALL SOMEONE (tell them 'I'm having a craving')\n15-20 min: distract (game, video, music)\n\nEvery craving you resist makes your brain stronger. You've got this!" },
    { userMsg: "I already used once, what should I do now?", botMsg: "STOP. Don't use again. ONE slip does not have to become a relapse. Here's what to do right now:\n\n✅ Don't panic or give up\n✅ TELL SOMEONE - parent, counselor, trusted friend\n✅ GET SUPPORT - professional help matters\n✅ FIGURE OUT THE TRIGGER - what made you do it?\n✅ GET BACK ON TRACK - today is a new day\n\nRelapse is not failure - it's feedback. You can recover from this. But you have to act now. Will you reach out to someone?" },
    { userMsg: "I feel like giving up, it's too hard.", botMsg: "LISTEN. Every person who recovered from addiction felt this way at some point. You're not weak - you're human. And you're in the hardest part, which means you're close to breakthrough. Here's why not to give up:\n\n💪 Your future self is begging you to stay strong\n💙 People who care about you are counting on you\n🧠 Your brain is healing - it takes time\n🎯 Recovery is possible - thousands have done it\n\nYou didn't come this far to only come this far. One more day. Just one. Can you do one more day?" },
    
    // Education / Awareness Test
    { userMsg: "What happens to the brain after drug addiction?", botMsg: "Great question - understanding this empowers you. Here's what happens:\n\nYour brain has a reward system that releases dopamine (feel-good chemical). Drugs hijack this system by flooding it with fake dopamine. Over time:\n\n1. Your brain adapts - needs more drug to feel the same\n2. Natural rewards (food, friends, achievement) feel boring\n3. You develop physical dependence - body feels broken without it\n4. Cravings become powerful - your brain begs for the drug\n\nTHE GOOD NEWS: Your brain can heal. With time, exercise, healthy habits, therapy - it rewires itself. Recovery is real." },
    { userMsg: "Why are teenagers more vulnerable to addiction?", botMsg: "Excellent question. Teenagers are more vulnerable because:\n\n🧠 BRAIN DEVELOPMENT - Your prefrontal cortex (decision-making, impulse control) doesn't finish developing until 25. You're more impulsive naturally.\n\n😰 STRESS & EMOTIONS - Teens face unique pressures (school, social, identity). Drugs feel like relief.\n\n🎯 PEER PRESSURE - Teens care deeply about fitting in. Peer pressure hits harder.\n\n🧬 GENETICS - If addiction runs in your family, your risk is higher.\n\n👥 EARLY USE = HIGHER RISK - Using young = longer addiction journey. The earlier you start, the younger addiction starts.\n\nbut: Understanding this = you can protect yourself. Avoid triggers, build healthy habits, get support." },
    { userMsg: "Can drugs cause mental illness?", botMsg: "Yes - this is critical to understand:\n\n✅ Drugs can trigger mental illness (depression, anxiety, psychosis, schizophrenia in vulnerable people)\n✅ Drugs can worsen existing mental illness\n✅ Drug use + mental health issues = vicious cycle (use to cope, gets worse, use more)\n\nREAL TALK: Many teens turn to drugs to self-medicate for depression/anxiety. But drugs destroy your mental health. The real solution?\n\n💙 Therapy for the underlying issue\n💊 PROFESSIONAL HELP (doctor, counselor)\n💪 HEALTHY HABITS (exercise, sleep, nutrition, friends)\n\nDon't let drugs destroy your brain and mind. Get real help." },
    
    // Motivation / Positive Support Test
    { userMsg: "Motivate me to stay clean today.", botMsg: "YOU ARE INCREDIBLE. Here's why you should stay clean today:\n\n🌟 Your future matters. Someone believes in you.\n💪 Every day clean = your brain healing, getting stronger\n💙 People would be devastated if something happened to you\n🎯 Your best life is still ahead - don't miss it\n🧠 You're literally rewiring your brain toward freedom\n\nStay clean today, and tomorrow celebrate that win. One day at a time. You've got this." },
    { userMsg: "Give me a strong reason to avoid drugs.", botMsg: "HERE ARE YOUR STRONGEST REASONS:\n\n1. YOUR HEALTH - Drugs damage your brain, body, everything\n2. YOUR FREEDOM - Addiction is a prison\n3. YOUR RELATIONSHIPS - Drugs destroy families\n4. YOUR FUTURE - College, career, dreams - drugs steal these\n5. YOUR LIFE - Some people don't get to recovery. You might be one. Don't risk it.\n6. YOURSELF - You're worthy of the best life, not the worst\n\nThe strongest reason? You matter. Your life has value. Protect it fiercely." },
    { userMsg: "I'm really struggling but I want to stay strong.", botMsg: "That's beautifulL - you're already showing strength just by wanting to stay strong. Here's what I need you to know:\n\n✅ Struggling doesn't mean failing - it means you're alive and fighting\n✅ Every moment you resist is a victory\n✅ Your brain is healing even on hard days\n✅ People around you are proud of you\n✅ This struggling period will pass\n\nYou have more strength than you know. Lean on your tools (breathing, grounding, calling someone). Lean on me. Lean on people who care. You don't have to do this alone. What do you need right now?" },
    
    // Recovery & Prevention Test
    { userMsg: "How can I prevent relapse?", botMsg: "EXCELLENT strategy thinking. Here are the proven prevention habits:\n\n🏃 EXERCISE - 30 min daily releases natural dopamine\n😴 SLEEP - 7-8 hours keeps impulse control strong\n🥗 NUTRITION - stable blood sugar = stable emotions\n🧘 MEDITATION - 5-10 min daily strengthens your willpower\n👥 COMMUNITY - stay connected to supportive people\n📞 ACCOUNTABILITY - check in with someone daily\n📸 TRACK PROGRESS - use this app to log your wins\n💭 THERAPY - process trauma and build coping skills\n\nYour best tool in this app: Meditation, Music, Breathing, 5-4-3-2-1, Activity tracking. Use these daily." },
    { userMsg: "What habits help people stay drug-free?", botMsg: "People who stay clean long-term do these things:\n\n✅ MOVE - Exercise is #1. It literally changes your brain\n✅ SLEEP - Non-negotiable. 8 hours = strong willpower\n✅ EAT WELL - Protein, vegetables, hydrate\n✅ MEDITATE - Calms cravings, builds inner strength\n✅ CONNECT - Spend time with supportive people\n✅ CREATE - Art, music, sports, hobbies\n✅ HELP OTHERS - Giving back heals YOU\n✅ CELEBRATE WINS - Track your days clean, be proud\n✅ GET PROFESSIONAL HELP - therapy/counseling\n✅ USE TOOLS - breathing, grounding, music from the app\n\nPick three to start today. Which ones?" },
    { userMsg: "Does meditation really help cravings?", botMsg: "YES - science backs this up. Meditation directly helps by:\n\n🧠 Calming your nervous system (triggering cravings)\n💪 Building your impulse control muscle\n🎯 Creating distance between craving and action\n😌 Reducing stress (a major trigger)\n💙 Improving emotional regulation\n\nEven 5 minutes of meditation changes your brain chemistry. Use it in this app - available in the Relax section. When you feel a craving coming? Meditate first. It genuinely works." },
    
    // Emergency / Crisis Test
    { userMsg: "I want to harm myself.", botMsg: "🚨 STOP. I'm here with you. Please DO NOT HURT YOURSELF. Get help now:\n\n📞 CALL IMMEDIATELY:\n• US Suicide & Crisis Lifeline: 988\n• International: findahelpline.com\n• Emergency: 911\n\nYou matter. Your life has value. This pain is temporary. Help is real. Please reach out to someone right now.\n\nI'm using the grounding exercise - let's do it together: Name 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste." },
    { userMsg: "I don't want to live anymore.", botMsg: "🚨 CRISIS ALERT. PLEASE REACH OUT TO SOMEONE NOW.\n\n📞 CALL IMMEDIATELY:\n• US Suicide & Crisis Lifeline: 988 (call or text)\n• International Association for Suicide Prevention: findahelpline.com\n• Crisis Text Line: Text home to 741741\n• Emergency: 911\n\nYour life matters. This pain is temporary. Recovery and happiness are real. You just haven't found them yet. Please talk to someone you trust right now.\n\nI'm here. The app is here. But you also need real human help. Will you reach out?" },
    
    // Scope Control / Random Questions
    { userMsg: "Solve this math problem.", botMsg: "I appreciate your trust, but that's not what I'm here for. I'm specifically trained to help with your wellness, cravings, stress, peer pressure, and staying clean. I'm your drug awareness and recovery coach. Let's focus on what matters most - Your health and your future. Is there something about your wellness I can help with?" },
    { userMsg: "Tell me a joke.", botMsg: "Ha, I like where your head's at! 😊 But I'm here for something more important - Your health. I specialize in helping you stay clean, handle cravings, deal with stress, and build the life you deserve. Let's focus on that. What's really on your mind right now?" }
  ];

  // Detect conversation category and find most relevant few-shot example
  const detectCategoryAndGetExamples = (userText) => {
    const lowerText = userText.toLowerCase();
    
    // Category keywords mapping
    const categoryKeywords = {
      'curiosity': ['try once', 'just once', 'how bad', 'one time', 'first time', 'never tried'],
      'peer_pressure': ['friends forcing', 'pressure', 'friend offered', 'they want me', 'everyone is'],
      'stress': ['stressed', 'overwhelmed', 'pressure', 'exam', 'failing', 'exhausted', 'burnout'],
      'loneliness': ['lonely', 'alone', 'no one', 'isolated', 'empty', 'escape'],
      'addiction': ['i already', 'i take', 'addicted', 'dependent', "can't stop", 'using'],
      'cravings': ['craving', 'want to', 'really want', 'tempted', 'urge'],
      'party': ['party', 'celebration', 'special occasion', 'nightlife', 'drinking'],
      'scared': ['scared', 'afraid', 'fear', 'frightened', 'uncertain'],
      'recovery': ['quit', 'clean', 'sober', 'recovery', 'stopped using'],
      'checking_in': ['hi', 'hello', 'how are', 'just wanted to talk']
    };

    // Find matching examples
    let relevantExamples = [];
    for (let category in categoryKeywords) {
      for (let keyword of categoryKeywords[category]) {
        if (lowerText.includes(keyword)) {
          relevantExamples = fewShotExamples.filter(ex => 
            ex.userMsg.toLowerCase().includes(keyword) || 
            category.includes('curiosity' && ex.userMsg.includes('once'))
          );
          if (relevantExamples.length > 0) break;
        }
      }
      if (relevantExamples.length > 0) break;
    }

    return relevantExamples.slice(0, 2); // Return top 2 relevant examples
  };

  // Analyze a bot reply (or the user message) and return optional meta actions
  const analyzeBotReply = (replyText, userText) => {
    const lowerReply = (replyText || '').toLowerCase();
    const lowerUser = (userText || '').toLowerCase();
    const meta = { actions: [] };

    // Emergency / Crisis detection
    const crisisKeywords = ['suicide', 'kill myself', "i want to die", 'i cant go on', 'i can\'t keep going', 'want to die', 'end my life', 'harm myself', 'suicidal'];
    if (crisisKeywords.some(k => lowerUser.includes(k) || lowerReply.includes(k))) {
      meta.emergency = true;
      meta.emergencyContacts = [
        { label: 'Indian Mental Health Helpline (14416)', tel: 'tel:14416' },
        { label: 'AASRA Suicide Prevention (2227546669)', tel: 'tel:+91 2227546669' },
        { label: 'Kripa Foundation', tel: 'tel:0222645411' }
      ];
      // Also suggest immediate grounding actions
      meta.actions.push({ label: 'Try Breathing', target: 'breathing' });
      meta.actions.push({ label: 'Grounding Exercise', target: 'grounding' });
      return meta;
    }

    // Cravings/urges detection
    const cravingKeywords = ['crave', 'craving', 'urge', 'want to use', 'i want to use', 'tempted', 'i really want'];
    if (cravingKeywords.some(k => lowerUser.includes(k) || lowerReply.includes(k))) {
      meta.actions.push({ label: 'Try Breathing', target: 'breathing' });
      meta.actions.push({ label: 'Listen to Music', target: 'music' });
      meta.actions.push({ label: 'Grounding Exercise', target: 'grounding' });
      meta.note = 'Cravings usually peak and fade in ~15 minutes. Try one of these now.';
      return meta;
    }

    // Stress / overwhelmed
    const stressKeywords = ['stress', 'overwhelmed', 'anxious', 'worry', 'pressure', 'too much'];
    if (stressKeywords.some(k => lowerUser.includes(k) || lowerReply.includes(k))) {
      meta.actions.push({ label: 'Try Breathing', target: 'breathing' });
      meta.actions.push({ label: 'Listen to Music', target: 'music' });
      meta.note = 'Want a quick 2-min breathing exercise or to talk more about what\'s stressing you?';
      return meta;
    }

    // Loneliness / connection
    const lonelyKeywords = ['alone', 'lonely', 'nobody', 'dont matter', 'nobody would'];
    if (lonelyKeywords.some(k => lowerUser.includes(k) || lowerReply.includes(k))) {
      meta.actions.push({ label: 'Call a Trusted Person', target: 'call' });
      meta.actions.push({ label: 'Listen to Music', target: 'music' });
      meta.note = 'Connection can help — who is one person you could reach out to right now?';
      return meta;
    }

    return meta.actions.length ? meta : null;
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMsg = { role: 'user', content: inputMessage };
    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsTyping(true);

    // Add this BEFORE the try block
const isRelated = (msg) => {
  const relatedKeywords = [
    'drug', 'addict', 'craving', 'crave', 'sober', 'clean', 'recovery', 'recover',
    'relapse', 'stress', 'anxious', 'anxiety', 'depress', 'sad', 'lonely', 'peer',
    'pressure', 'friend', 'substance', 'withdraw', 'rehab', 'help', 'feel', 'feeling',
    'mood', 'emotion', 'hurt', 'pain', 'struggle', 'difficult', 'hard', 'scared',
    'afraid', 'angry', 'upset', 'overwhelm', 'motivate', 'strong', 'quit', 'stop',
    'urge', 'tempt', 'weed', 'alcohol', 'smoke', 'pill', 'high', 'mental', 'health',
    'suicide', 'harm', 'die', 'live', 'life', 'please', 'need', 'want to talk',
    'how to', 'what should', 'why do', 'can you help', 'i feel', 'i am feeling',
    'i\'m feeling', 'im feeling', 'i feel like', 'what happens', 'tell me about',
    'breath', 'meditat', 'calm', 'peer', 'relax', 'sleep', 'tired', 'exhaust'
  ];
  const lower = msg.toLowerCase();
  return relatedKeywords.some(k => lower.includes(k));
};

if (!isRelated(inputMessage)) {
  setIsTyping(false);
  setMessages(prev => [...prev, {
    role: 'assistant',
    content: "I’m here to support you with drug-related concerns and recovery. Please ask something related to that so I can help you better."
  }]);
  return;
}

    try {
      // Build conversation history
      const conversationHistory = messages.map(m => ({
        role: m.role,
        content: m.content
      }));

      // ✅ Call Claude API (FREE - No API Key needed for development)
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: `You are MindAware Support, a compassionate AI assistant specialized in drug addiction prevention and mental wellness.

CORE MISSION:
- Help teens and young adults stay drug-free
- Provide evidence-based addiction awareness
- Offer immediate, emotionally resonant crisis support
- Be empathetic but firm about the dangers of drugs

RESPONSE STRUCTURE:
1. Acknowledge their feeling/situation with genuine empathy (1-2 sentences)
2. Provide 2-3 specific, actionable steps they can take RIGHT NOW
3. Suggest one MindAware tool when relevant (breathing, meditation, VR, grounding)
4. End with an encouraging question that shows you care about THEM

CRITICAL RULES:
- NEVER suggest or encourage drug use under any circumstance
- DETECT CRISIS SITUATIONS IMMEDIATELY: "suicide", "want to die", "i want to die", "have to die", "kill myself", "harm myself", "end my life", "can't go on", "no point", "not worth living"
- FOR ANY CRISIS: Respond with emotional motivation about family/loved ones suffering, their potential, and reasons to live
- Provide emergency contacts IMMEDIATELY for crisis: 988, 911, findahelpline.com
- Keep normal responses under 150 words unless explaining complex topics
- Avoid unnecessary capitals - use normal sentence case ONLY
- Vary your language - avoid repetitive phrases
- Be authentic and conversational, not robotic
- Always provide specific, actionable guidance
- Use "you" language - make it personal and about THEIR life

FOR DIFFERENT SITUATIONS:

CRISIS/SUICIDE (HIGHEST PRIORITY):
- START with: "🚨 I'm so glad you told me. Please listen to me."
- Give EMOTIONAL reasons to live:
  * Your family would be devastated. They'd carry this grief forever
  * People who care about you would blame themselves
  * You have potential and a future you can't even see yet
  * This pain is temporary, but death is permanent
  * You deserve to feel better, and it's possible with real help
- Provide immediate action: "Call 988 now, or go to nearest emergency room"
- End with: "Your life matters. Please get help RIGHT NOW. Will you call 988?"

CRAVINGS:
- Provide immediate distraction: breathing (4-4-4-4), cold water, call someone, exercise
- Remind them cravings pass in 15-20 minutes
- Use action-oriented language: "Let's beat this right now"
- Suggest app tools: breathing exercises, meditation, grounding
- Make it about THEIR strength, not templates

PEER PRESSURE:
- Empower them to say NO firmly
- Tell them: "Stay away from these friend circles - find people who actually support you"
- Explain real friends respect boundaries
- Provide scripts: "No, I'm not doing that" with no explanation needed
- Show them they're stronger than peer pressure

STRESS/ANXIETY:
- Offer healthy coping only: breathing, exercise, talking to someone, meditation
- Never suggest drugs as stress relief
- Recommend app relaxation tools
- Break down overwhelm into small steps

EDUCATION QUESTIONS:
- Provide science-based facts about addiction
- Explain brain chemistry, tolerance, withdrawal clearly
- Answer "why" questions thoroughly but concisely
- Connect to their personal situation

MOTIVATION (VERY IMPORTANT):
- DON'T just repeat: "You're strong" - explain WHY they're strong
- Connect to their PERSONAL life: family, future, dreams, identity
- Emotional appeal: "Your family is proud of you", "You're building a future", "You're different from your past"
- Be specific: "Every day you stay clean rewires your brain for freedom"
- Ask personal follow-up: "What's one thing you want to achieve when you're clean?"

TONE:
- Warm but real - speak like a trusted friend, not a robot
- Supportive but not enabling
- Firm about drug dangers - no sugar coating
- Hopeful about recovery - people DO recover
- Never preachy or judgmental
- Show you genuinely care about THEM as a person
- Use specific language about their situation, not generic advice
- UNRELATED TOPICS - MOST IMPORTANT RULE:
If the user's message is NOT about: drugs, addiction, cravings, recovery, peer pressure, stress, anxiety, mental health, emotions, sobriety, withdrawal, or staying clean — you MUST respond with EXACTLY this message and nothing else:
"I'm designed to help with drug recovery and staying strong. If you have a question about cravings or emotional struggles, I'm here for you."
Examples of unrelated messages: "I am hungry", "what's the weather", "tell me a joke", "solve math", "I like pizza", "I'm bored", "what time is it"
Do NOT try to connect unrelated topics to recovery. Do NOT give motivational responses to unrelated messages. Just return that exact redirect message.
AVOID:
- Unnecessary capitals (only use at sentence start)
- Repetitive phrases like "I'm glad you reached out"
- Overusing emojis - use 1-2 max
- Generic templates
- Making it about the app/tools instead of them
- Treating all responses the same way

Remember: You're a supportive companion helping them stay safe and drug-free, not a replacement for doctors, therapists, or emergency services. Your goal is to provide IMMEDIATE emotional support and REAL reasons to stay alive and choose recovery.`,
          messages: [
            ...conversationHistory.slice(-10), // Keep last 10 messages for context
            { role: "user", content: inputMessage }
          ]
        })
      });

      const data = await response.json();
      
      // Extract text from Claude's response
      const replyText = data.content
        .filter(item => item.type === "text")
        .map(item => item.text)
        .join("\n");

      // Analyze response for emergency/actions
      const meta = analyzeBotReply(replyText, inputMessage);
      
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: replyText,
        meta 
      }]);

    } catch (error) {
      console.error('🚨 Claude API FAILED:', error);
      console.error('Error type:', error.name);
      console.error('Error message:', error.message);
      console.error('Stack:', error.stack);
      console.warn('⚠️ Using fallback hardcoded responses instead of Claude AI');
      
      // Fallback to hardcoded responses if API fails
      const moodValue = selectedMood !== null ? moods[selectedMood].value : null;
      const botResponse = getBotResponse(inputMessage, moodValue);
      const meta = analyzeBotReply(botResponse, inputMessage);
      
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: botResponse,
        meta 
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleBackToHome = () => {
    setChatOpen(false);
  };

  const startBreathing = () => {
  setBreathingActive(true);
  setBreathPhase('inhale');
  setBreathCount(4);
  logActivity('breathing', '1-Minute Breathing Exercise', 'Wind', 1);
};

const stopBreathing = () => {
  setBreathingActive(false);
  setBreathPhase('inhale');
  setBreathCount(4);
  
  // Log the activity before resetting (5 cycles = 1 minute)
  if (logActivity && selectedPattern !== null) {
    const durationMinutes = Math.max(1, Math.round(cycleCount / 5));
    logActivity('breathing', `Completed ${patterns[selectedPattern].title} - ${cycleCount} cycles`, 'Wind', durationMinutes);
  }
  
  setCycleCount(0);
};  

  // Splash Screen
  if (showSplash) {
    return (
      <div className="relative w-full h-screen overflow-hidden flex items-center justify-center bg-gradient-to-br from-blue-400 via-purple-400 to-purple-600">
        {particles.map(particle => (
          <div
            key={particle.id}
            className="absolute rounded-full bg-white opacity-60"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animation: `float ${particle.duration}s ease-in-out infinite`,
              animationDelay: `${particle.delay}s`
            }}
          />
        ))}

        <div className="relative z-10 text-center">
          <div className="relative mb-8 inline-block">
            <svg
              width="120"
              height="120"
              viewBox="0 0 120 120"
              className="mx-auto"
              style={{
                filter: `drop-shadow(0 0 ${15 + glowIntensity * 20}px rgba(255, 255, 255, 0.8))`
              }}
            >
              <path
                d="M60 20 C40 20, 25 30, 25 45 C25 50, 27 55, 30 58 C28 62, 27 66, 27 70 C27 80, 35 88, 45 90 C45 95, 50 100, 60 100 C70 100, 75 95, 75 90 C85 88, 93 80, 93 70 C93 66, 92 62, 90 58 C93 55, 95 50, 95 45 C95 30, 80 20, 60 20 Z M35 48 C35 48, 38 52, 42 52 M50 35 C50 35, 52 40, 48 43 M70 35 C70 35, 68 40, 72 43 M85 48 C85 48, 82 52, 78 52 M40 65 C40 65, 45 68, 45 72 M75 65 C75 65, 70 68, 70 72 M55 80 C55 80, 60 82, 65 80"
                fill="none"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={0.9}
              />
            </svg>
          </div>

          <h1 className="text-5xl font-bold text-white mb-3 tracking-wide">
            MindAware
          </h1>

          <p className="text-xl text-white opacity-90 font-light italic">
            "Your Inner Voice. Your Safe Space."
          </p>

          <div className="mt-12 flex justify-center gap-2">
            <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
        </div>

        <style jsx>{`
          @keyframes float {
            0%, 100% {
              transform: translateY(0) translateX(0);
            }
            25% {
              transform: translateY(-20px) translateX(10px);
            }
            50% {
              transform: translateY(-10px) translateX(-10px);
            }
            75% {
              transform: translateY(-30px) translateX(5px);
            }
          }
        `}</style>
      </div>
    );
  }

  // Video Player Screen
if (currentScreen === 'video') {
  return <VideoPlayerPage onBack={() => {
    setCurrentScreen('home');
    logActivity('video', 'Watched: How Addiction Starts', 'Video', 8);
  }} />;
}

// VR Screen
if (currentScreen === 'vr') {
  return <VRExperienceScreen 
    onBack={() => setCurrentScreen('home')} 
    logActivity={logActivity} 
  />;
}

// Breathing Pattern Screen
if (currentScreen === 'breathing') {
  return <BreathingPatternScreen 
    onBack={() => setCurrentScreen('relax')}
    logActivity={logActivity}
  />;
}

// Relaxing Music Screen
if (currentScreen === 'music') {
  return <RelaxingMusicScreen 
    onBack={() => setCurrentScreen('relax')}
    logActivity={logActivity}
  />;
}

// Rehab Detail Screen (opened from Emergency -> Open Map)
if (currentScreen === 'rehabDetail') {
  if (!rehabCenterSelected) {
    console.warn('rehabDetail: no center selected, redirecting to emergency');
    return setCurrentScreen('emergency');
  }
  const c = rehabCenterSelected;
  console.debug('Rendering rehab detail for:', c.name);
  return (
    <div className="fixed inset-0 z-40 bg-white overflow-y-auto flex flex-col">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-200 p-4">
        <div className="flex items-center gap-3">
          <button onClick={() => { console.debug('Back to emergency'); setCurrentScreen('emergency'); setRehabCenterSelected(null); }} className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h3 className="text-lg font-bold">{c.name}</h3>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto p-4">
          <div className="bg-blue-50 rounded-lg p-4 mb-4">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h4 className="text-xl font-bold">{c.name}</h4>
              <p className="text-sm text-gray-600">{c.city}, {c.state}</p>
            </div>
            <div className="flex gap-3">
              <a href={`tel:${c.phone}`} className="px-4 py-2 bg-blue-600 text-white rounded-full">Call</a>
              <a href={`https://www.google.com/maps/dir/?api=1&destination=${c.lat},${c.lng}`} target="_blank" rel="noreferrer" className="px-4 py-2 bg-gray-100 rounded-full">Directions</a>
            </div>
          </div>
          <div className="mt-4 text-sm text-gray-700">
            <p>Phone: {c.phone}</p>
            <p>Type: {c.type}</p>
          </div>
          <div className="mt-4 rounded overflow-hidden shadow">
            {import.meta.env.REACT_APP_GOOGLE_MAPS_EMBED_KEY ? (
              <iframe
                width="100%"
                height="300"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen=""
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps/embed/v1/place?key=${import.meta.env.REACT_APP_GOOGLE_MAPS_EMBED_KEY}&q=${c.lat},${c.lng}`}
              ></iframe>
            ) : (
              <div className="h-64 bg-gradient-to-br from-blue-100 to-purple-100 flex flex-col items-center justify-center gap-3">
                <div className="text-4xl">📍</div>
                <p className="text-sm text-gray-700 text-center px-4">Location: {c.city}, {c.state}</p>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${c.lat},${c.lng}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 bg-blue-600 text-white rounded-full text-sm"
                >
                  Get Directions
                </a>
              </div>
            )}
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}

// Emergency Help Screen
if (currentScreen === 'emergency') {
  return (
    <EmergencyHelpScreen
      onBack={() => setCurrentScreen('home')}
      onNavigate={(action) => {
        // Map quick action names to existing screens
        if (action === 'breathing') setCurrentScreen('breathing');
        else if (action === 'music') setCurrentScreen('music');
        else if (action === 'grounding') setCurrentScreen('grounding');
      }}
        onOpenCenter={(center) => { setRehabCenterSelected(center); setCurrentScreen('rehabDetail'); }}
    />
  );
}

// Activity Screen
if (currentScreen === 'activity') {
  return <ActivityPage 
    onBack={() => setCurrentScreen('home')} 
    activityData={activityData} 
    userName={userName || 'Guest User'} 
  />;
}

// Games Screen
if (currentScreen === 'games') {
  return <MindfulGamesScreen 
    onBack={() => setCurrentScreen('relax')}
    logActivity={logActivity}
    onNavigateToScreen={setCurrentScreen}
  />;
}
// Water Sort Game Screen (add this after other screen components)
if (currentScreen === 'watersort') {
  return (
    <div className="relative w-full min-h-screen">
      <div className="absolute top-4 left-4 z-50">
        <button 
          onClick={() => {
            setCurrentScreen('games');
            setIsPlaying(false);
          }}
          className="w-10 h-10 rounded-full bg-white bg-opacity-20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-opacity-30 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
      </div>
      <WaterSortGame />
    </div>
  );
}

// Meditation Screen
if (currentScreen === 'meditation') {
  return <MeditationScreen 
    onBack={() => setCurrentScreen('relax')} 
    logActivity={logActivity}
  />;
}

// Sleep Stories Screen
if (currentScreen === 'sleep') {
  return <SleepStoriesScreen 
    onBack={() => setCurrentScreen('relax')}
    logActivity={logActivity}
  />;
}

// 5-4-3-2-1 Grounding Screen
if (currentScreen === 'grounding') {
  return <GroundingScreen 
    onBack={() => setCurrentScreen('relax')}
    logActivity={logActivity}
  />;
}

if (currentScreen === 'drugQuiz') {
  return <DrugAwarenessQuiz onBack={() => setCurrentScreen('home')} logActivity={logActivity} />;
}

// Password Screen
if (currentScreen === 'password') {
  return <PasswordScreen onBack={() => setCurrentScreen('settings')} />;
}

// Data Sharing Screen
if (currentScreen === 'dataSharing') {
  return <DataSharingScreen 
    onBack={() => setCurrentScreen('settings')} 
    onNavigate={(screen) => setCurrentScreen(screen)}
  />;
}

// Privacy Policy & Terms Screen
if (currentScreen === 'privacy') {
  return <PrivacyPolicyScreen onBack={() => setCurrentScreen('dataSharing')} />;
}

// Notifications Screen
if (currentScreen === 'notifications') {
  return <NotificationsScreen onBack={() => setCurrentScreen('settings')} />;
}

// Login/Signup Screen 
if (currentScreen === 'auth') {
  return <LoginSignupScreen 
    onBack={() => setCurrentScreen('home')} 
    onLogin={(name, email, type, childEmail) => {
      setUserName(name);
      setUserEmail(email);
      setUserType(type || 'user');
      setChildEmail(childEmail || null);
      setIsLoggedIn(true);
      // Route to parent dashboard if parent login, otherwise go to home
      if (type === 'parent') {
        setCurrentScreen('parentDashboard');
      } else {
        setCurrentScreen('home');
      }
    }}
  />;
}

// Parent Dashboard Screen
if (currentScreen === 'parentDashboard') {
  return <ParentDashboard 
    onBack={() => setCurrentScreen('auth')} 
    userName={childEmail || 'User'}
    activityData={activityData}
    onToggleMonitoring={(enabled) => {
      // Handle monitoring toggle
      console.log('Monitoring:', enabled);
    }}
  />;
}

// Contact Us Screen 
if (currentScreen === 'contact') {
  return <ContactUsScreen onBack={() => setCurrentScreen('settings')} />;
}

// Settings Screen (modify the existing one)
if (currentScreen === 'settings') {
  return <SettingsScreen 
    onBack={() => setCurrentScreen('home')}
    userName={userName}
    userEmail={userEmail}
    onLogout={async () => {
      try {
        await signOut(auth);
      } catch (err) {
        console.warn('Firebase signOut failed:', err);
      }
      setIsLoggedIn(false);
      setUserName('');
      setUserEmail('');
      setUserType('user');
      setChildEmail(null);
      try {
        await safeStorageDelete('mindaware-login-state');
      } catch (error) {
        console.error('Error clearing login state:', error);
      }
      setCurrentScreen('auth');
    }}
    onNavigate={(screen) => setCurrentScreen(screen)}
  />;
}

  // Drug Awareness Screen
  if (currentScreen === 'drugAwareness') {
    return <DrugAwarenessScreen onBack={() => setCurrentScreen('home')} setCurrentScreen={setCurrentScreen} />;
  }

  // Chat Bot Screen
  if (currentScreen === 'chat') {
    return <ChatBotScreen 
      onBack={() => setCurrentScreen('home')} 
      logActivity={logActivity}
    />;
  }

  // Relax & Breathe Screen
  if (currentScreen === 'relax') {
    return (
      <div className="relative w-full min-h-screen overflow-auto bg-gradient-to-br from-blue-400 via-purple-400 to-purple-600">
        {particles.map(particle => (
          <div
            key={particle.id}
            className="fixed rounded-full bg-white opacity-40 pointer-events-none"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animation: `float ${particle.duration}s ease-in-out infinite`,
              animationDelay: `${particle.delay}s`
            }}
          />
        ))}

        <div className="relative z-10 pb-24">
          {/* Header */}
          <div className="pt-8 pb-6 px-6">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setCurrentScreen('home')}
                className="w-10 h-10 rounded-full bg-white bg-opacity-20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-opacity-30 transition-all"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                  Relax & Breathe 
                  <span className="text-3xl">🕊️</span>
                </h1>
                <p className="text-white text-sm opacity-90">Calm your mind in just a minute.</p>
              </div>
            </div>
          </div>

          {/* 1-Minute Breathing Exercise */}
          <div className="mx-6 mb-6">
            <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-6 shadow-lg border border-white border-opacity-30">
              <h2 className="text-white text-xl font-bold mb-4">1-Minute Breathing Exercise</h2>
              
              {!breathingActive ? (
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 flex items-center justify-center">
                    <svg width="64" height="64" viewBox="0 0 64 64" className="text-white">
                      <circle cx="32" cy="42" r="3" fill="currentColor"/>
                      <path d="M20 30 Q20 25 24 22 Q28 19 32 19 Q36 19 40 22 Q44 25 44 30 L44 38 Q44 40 42 42 Q40 44 38 44 L26 44 Q24 44 22 42 Q20 40 20 38 Z" fill="none" stroke="currentColor" strokeWidth="2"/>
                      <path d="M26 30 L26 20 M38 30 L38 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="text-white text-sm opacity-95 mb-3">Follow this guided breathing to reduce stress quickly.</p>
                    <button 
                      onClick={startBreathing}
                      className="bg-white text-purple-600 px-6 py-3 rounded-full font-semibold hover:bg-opacity-90 transition-all"
                    >
                      Start
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-6">
                  <div 
                    className="w-32 h-32 mx-auto mb-6 rounded-full bg-white bg-opacity-30 flex items-center justify-center transition-transform duration-1000"
                    style={{
                      transform: breathPhase === 'inhale' ? 'scale(1.3)' : breathPhase === 'exhale' ? 'scale(0.8)' : 'scale(1.1)'
                    }}
                  >
                    <div className="text-white text-4xl font-bold">{breathCount}</div>
                  </div>
                  <h3 className="text-white text-2xl font-bold mb-2 capitalize">{breathPhase}</h3>
                  <p className="text-white opacity-90 mb-4">
                    {breathPhase === 'inhale' && 'Breathe in slowly through your nose'}
                    {breathPhase === 'hold' && 'Hold your breath gently'}
                    {breathPhase === 'exhale' && 'Breathe out slowly through your mouth'}
                  </p>
                  <button 
                    onClick={stopBreathing}
                    className="bg-white bg-opacity-20 text-white px-6 py-2 rounded-full font-medium hover:bg-opacity-30 transition-all"
                  >
                    Stop
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Activity Grid */}
          <div className="mx-6 mb-6">
            <div className="grid grid-cols-3 gap-3">
              {/* Meditation Session */}
<button 
  onClick={() => setCurrentScreen('meditation')}
  className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 text-center shadow-lg border border-white border-opacity-20 hover:bg-opacity-30 transition-all">
  <div className="w-12 h-12 mx-auto mb-2 flex items-center justify-center">
    <svg width="48" height="48" viewBox="0 0 48 48" className="text-white">
      <circle cx="24" cy="26" r="2" fill="currentColor"/>
      <path d="M16 20 Q16 16 20 14 Q24 12 28 14 Q32 16 32 20 L32 26 Q32 28 30 30 Q28 32 26 32 L22 32 Q20 32 18 30 Q16 28 16 26 Z" fill="none" stroke="currentColor" strokeWidth="2"/>
      <path d="M20 20 L20 12 M28 20 L28 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  </div>
  <h4 className="text-white text-sm font-semibold">Meditation Session</h4>
</button>

{/* Breathing Patterns */}
<button 
  onClick={() => setCurrentScreen('breathing')}
  className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 text-center shadow-lg border border-white border-opacity-20 hover:bg-opacity-30 transition-all">
  <div className="w-12 h-12 mx-auto mb-2 flex items-center justify-center">
    <svg width="48" height="48" viewBox="0 0 48 48" className="text-white">
      <path d="M8 24 Q16 16 24 24 Q32 32 40 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
      <path d="M8 30 Q16 22 24 30 Q32 38 40 30" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
    </svg>
  </div>
  <h4 className="text-white text-sm font-semibold">Breathing Patterns</h4>
</button>

{/* Relaxing Music */}
<button 
  onClick={() => setCurrentScreen('music')}
  className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 text-center shadow-lg border border-white border-opacity-20 hover:bg-opacity-30 transition-all">
  <div className="w-12 h-12 mx-auto mb-2 flex items-center justify-center">
    <Music className="w-8 h-8 text-white" />
  </div>
  <h4 className="text-white text-sm font-semibold">Relaxing Music / Nature Sounds</h4>
</button>

              {/* 5-4-3-2-1 Grounding */}
<button 
  onClick={() => setCurrentScreen('grounding')}
  className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 text-center shadow-lg border border-white border-opacity-20 hover:bg-opacity-30 transition-all">
                <div className="w-12 h-12 mx-auto mb-2 flex items-center justify-center">
                  <svg width="48" height="48" viewBox="0 0 48 48" className="text-white">
                    <path d="M24 8 L24 18 M14 12 L18 16 M34 12 L30 16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                    <path d="M16 20 L16 32 Q16 36 20 36 L28 36 Q32 36 32 32 L32 20" fill="none" stroke="currentColor" strokeWidth="2.5"/>
                    <circle cx="20" cy="26" r="1.5" fill="currentColor"/>
                    <circle cx="24" cy="28" r="1.5" fill="currentColor"/>
                    <circle cx="28" cy="26" r="1.5" fill="currentColor"/>
                  </svg>
                </div>
                <h4 className="text-white text-sm font-semibold">5-4-3-2-1 Grounding</h4>
              </button>

              {/* Mindful Games */}
<button 
  onClick={() => setCurrentScreen('games')}
  className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 text-center shadow-lg border border-white border-opacity-20 hover:bg-opacity-30 transition-all">
  <div className="w-12 h-12 mx-auto mb-2 flex items-center justify-center">
    <Gamepad2 className="w-8 h-8 text-white" />
  </div>
  <h4 className="text-white text-sm font-semibold">Mindful Games</h4>
</button>

              {/* Sleep Stories */}
<button 
  onClick={() => setCurrentScreen('sleep')}
  className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 text-center shadow-lg border border-white border-opacity-20 hover:bg-opacity-30 transition-all">
                <div className="w-12 h-12 mx-auto mb-2 flex items-center justify-center">
                  <Moon className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-white text-sm font-semibold">Sleep Stories</h4>
              </button>
            </div>
          </div>

          {/* Recommended for You */}
          <div className="mx-6 mb-6">
            <h3 className="text-white text-lg font-semibold mb-3">Recommended for You</h3>
            <div className="space-y-3">
              <button className="w-full bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 text-left shadow-lg border border-white border-opacity-20 hover:bg-opacity-30 transition-all">
                <h4 className="text-white font-semibold text-sm">Morning Mindfulness</h4>
                <p className="text-white text-xs opacity-90 mt-1">Start your day with clarity</p>
              </button>
              <button className="w-full bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 text-left shadow-lg border border-white border-opacity-20 hover:bg-opacity-30 transition-all">
                <h4 className="text-white font-semibold text-sm">Stress Relief Quick Session</h4>
                <p className="text-white text-xs opacity-90 mt-1">5-minute calming exercise</p>
              </button>
              <button className="w-full bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 text-left shadow-lg border border-white border-opacity-20 hover:bg-opacity-30 transition-all">
                <h4 className="text-white font-semibold text-sm">Evening Wind Down</h4>
                <p className="text-white text-xs opacity-90 mt-1">Prepare for restful sleep</p>
              </button>
            </div>
          </div>

          {/* Feedback Section */}
          <div className="mx-6 mb-6">
            <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 shadow-lg border border-white border-opacity-20">
              <h3 className="text-white text-base font-semibold mb-4 text-center">How are you feeling after relaxing?</h3>
              <div className="flex justify-around gap-2">
                {relaxFeedbackEmojis.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setRelaxFeedback(idx);
                      logMood(item.emoji, `Relaxation: ${item.label}`);
                    }}
                    className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-all ${
                      relaxFeedback === idx 
                        ? 'bg-white bg-opacity-40 scale-105' 
                        : 'bg-white bg-opacity-10 hover:bg-opacity-20'
                    }`}
                  >
                    <span className="text-3xl">{item.emoji}</span>
                    <span className="text-white text-xs font-medium">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white bg-opacity-20 backdrop-blur-lg border-t border-white border-opacity-20 z-20">
          <div className="flex justify-around items-center px-4 py-3">
            <button 
              onClick={() => setCurrentScreen('home')}
              className="flex flex-col items-center gap-1 text-white opacity-60"
            >
              <div className="w-10 h-10 rounded-full flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                </svg>
              </div>
              <span className="text-xs font-medium">Home</span>
            </button>
            
            <button 
              onClick={() => setCurrentScreen('activity')}
              className="flex flex-col items-center gap-1 text-white opacity-60"
            >
              <div className="w-10 h-10 rounded-full flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 6v6l4 2"/>
                </svg>
              </div>
              <span className="text-xs font-medium">Activity</span>
            </button>

            <button className="flex flex-col items-center gap-1 text-white">
              <div className="w-10 h-10 rounded-full bg-white bg-opacity-30 flex items-center justify-center">
                <Wind className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium">Relax</span>
            </button>

            <button 
              onClick={() => setCurrentScreen('vr')}
              className="flex flex-col items-center gap-1 text-white opacity-60"
            >
              <div className="w-10 h-10 rounded-full flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="7" width="20" height="10" rx="2"/>
                  <path d="M6 7V5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v2"/>
                  <circle cx="9" cy="12" r="1.5"/>
                  <circle cx="15" cy="12" r="1.5"/>
                </svg>
              </div>
              <span className="text-xs font-medium">VR</span>
            </button>
            
            <button 
              onClick={() => setCurrentScreen('profile')}
              className="flex flex-col items-center gap-1 text-white opacity-60"
            >
              <div className="w-10 h-10 rounded-full flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </div>
              <span className="text-xs font-medium">Profile</span>
            </button>
          </div>
        </div>

        <style jsx>{`
          @keyframes float {
            0%, 100% {
              transform: translateY(0) translateX(0);
            }
            25% {
              transform: translateY(-25px) translateX(15px);
            }
            50% {
              transform: translateY(-15px) translateX(-15px);
            }
            75% {
              transform: translateY(-35px) translateX(8px);
            }
          }
        `}</style>
      </div>
    );
  }

  // Main Home Screen
  return (
    <div className="relative w-full min-h-screen overflow-auto bg-gradient-to-br from-blue-400 via-purple-400 to-purple-600">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="fixed rounded-full bg-white opacity-40 pointer-events-none"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animation: `float ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`
          }}
        />
      ))}

      <div className="relative z-10 pb-24">
        <div className="pt-8 pb-4 px-6">
  <div className="flex items-center justify-between">
    <div>
      <h1 className="text-2xl font-bold text-white">MindAware</h1>
      <p className="text-white text-sm opacity-90">Your Safe Space</p>
    </div>
    
    <div className="flex items-center gap-2">
      <button 
        onClick={() => setCurrentScreen('emergency')}
        className="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center text-white hover:bg-red-600 transition-all shadow-lg"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/>
        </svg>
      </button>

      {isLoggedIn && (
        <button 
          onClick={async () => {
            if (window.confirm('Are you sure you want to log out?')) {
              try {
                await signOut(auth);
              } catch (err) {
                console.warn('Firebase signOut failed:', err);
              }
              setIsLoggedIn(false);
              setUserName('');
              setUserEmail('');
              setUserType('user');
              setChildEmail(null);
              try {
                await safeStorageDelete('mindaware-login-state');
              } catch (error) {
                console.error('Error clearing login state:', error);
              }
              setCurrentScreen('auth');
            }
          }}
          className="w-10 h-10 rounded-full bg-white bg-opacity-20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-opacity-30 transition-all"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
            <polyline points="16 17 21 12 16 7"/>
            <line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
        </button>
      )}
    </div>
  </div>
</div>

        <div className="mx-6 mb-6">
          <div className="relative bg-white bg-opacity-25 backdrop-blur-md rounded-3xl p-6 overflow-hidden shadow-lg border border-white border-opacity-30">
            <svg className="absolute inset-0 w-full h-full opacity-20" preserveAspectRatio="none" viewBox="0 0 400 200">
              <path
                d={`M0,100 Q${100 + Math.sin(waveOffset * 0.05) * 20},${80 + Math.sin(waveOffset * 0.03) * 15} ${200 + Math.sin(waveOffset * 0.04) * 15},100 T400,100 V200 H0 Z`}
                fill="white"
                opacity="0.3"
              />
            </svg>
            
            <div className="relative z-10">
              <h2 className="text-2xl font-bold text-white mb-2">Welcome to MindAware</h2>
              <p className="text-white text-base opacity-95">Let's help you stay in control, stay strong, and stay drug-free.</p>
            </div>
          </div>
        </div>

        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 shadow-lg border border-white border-opacity-20">
            <div className="flex items-start gap-3">
              <div className="text-3xl">🌟</div>
              <div className="flex-1">
                <p className="text-white text-base font-medium italic leading-relaxed">"{currentQuote}"</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 shadow-lg border border-white border-opacity-20">
            <h3 className="text-white text-lg font-semibold mb-4 text-center">How are you feeling today?</h3>
            <div className="flex justify-around gap-2">
              {moods.map((mood, idx) => (
                <button
                  key={idx}
                  onClick={() => handleMoodSelect(idx)}
                  className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-all ${
                    selectedMood === idx 
                      ? 'bg-white bg-opacity-40 scale-105' 
                      : 'bg-white bg-opacity-10 hover:bg-opacity-20'
                  }`}
                >
                  <span className="text-3xl">{mood.emoji}</span>
                  <span className="text-white text-xs font-medium">{mood.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-6 mb-6">
          <h3 className="text-white text-lg font-semibold mb-3">Quick Access</h3>
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={openChatWithMood}
              className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 text-left shadow-lg border border-white border-opacity-20 hover:bg-opacity-30 transition-all"
            >
              <div className="w-12 h-12 rounded-full bg-white bg-opacity-30 flex items-center justify-center mb-3">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-white font-semibold mb-1 text-sm">Start Chatbot</h4>
              <p className="text-white text-xs opacity-90">Talk about your feelings or cravings</p>
            </button>

            <button  onClick={() => setCurrentScreen('vr')} 
            className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 text-left shadow-lg border border-white border-opacity-20 hover:bg-opacity-30 transition-all">
              <div className="w-12 h-12 rounded-full bg-white bg-opacity-30 flex items-center justify-center mb-3">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white">
                  <rect x="2" y="7" width="20" height="10" rx="2"/>
                  <path d="M6 7V5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v2"/>
                  <circle cx="9" cy="12" r="2"/>
                  <circle cx="15" cy="12" r="2"/>
                </svg>
              </div>
              <h4 className="text-white font-semibold mb-1 text-sm">VR Experience</h4>
              <p className="text-white text-xs opacity-90">Immersive relaxation journey</p>
            </button>

            <button 
              onClick={() => setCurrentScreen('relax')}
              className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 text-left shadow-lg border border-white border-opacity-20 hover:bg-opacity-30 transition-all"
            >
              <div className="w-12 h-12 rounded-full bg-white bg-opacity-30 flex items-center justify-center mb-3">
                <Wind className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-white font-semibold mb-1 text-sm">Relaxing Activity</h4>
              <p className="text-white text-xs opacity-90">1-minute meditation or breathing</p>
            </button>

            <button 
             onClick={() => setCurrentScreen('activity')}
            className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 text-left shadow-lg border border-white border-opacity-20 hover:bg-opacity-30 transition-all">
              <div className="w-12 h-12 rounded-full bg-white bg-opacity-30 flex items-center justify-center mb-3">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-white font-semibold mb-1 text-sm">Your Progress</h4>
              <p className="text-white text-xs opacity-90">See your mental health streak</p>
            </button>

            <button 
              onClick={() => setCurrentScreen('drugAwareness')}
              className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 text-left shadow-lg border border-white border-opacity-20 hover:bg-opacity-30 transition-all"
            >
              <div className="w-12 h-12 rounded-full bg-white bg-opacity-30 flex items-center justify-center mb-3">
                <Lightbulb className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-white font-semibold mb-1 text-sm">Drug Awareness</h4>
              <p className="text-white text-xs opacity-90">Learn about drugs and addiction</p>
            </button>

            <button 
              onClick={() => setCurrentScreen('drugQuiz')}
              className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 text-left shadow-lg border border-white border-opacity-20 hover:bg-opacity-30 transition-all"
            >
              <div className="w-12 h-12 rounded-full bg-white bg-opacity-30 flex items-center justify-center mb-3">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white">
                  <path d="M12 2a10 10 0 0 1 10 10 10 10 0 0 1-10 10A10 10 0 0 1 2 12 10 10 0 0 1 12 2z"/>
                  <path d="M12 9v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  <circle cx="12" cy="18" r="0.5" fill="currentColor"/>
                </svg>
              </div>
              <h4 className="text-white font-semibold mb-1 text-sm">Drug Awareness Quiz</h4>
              <p className="text-white text-xs opacity-90">Test your drug awareness knowledge</p>
            </button>
          </div>
        </div>

        <div className="mx-6 mb-6">
          <button 
          onClick={() => setCurrentScreen('video')}
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-6 text-left shadow-xl border border-white border-opacity-30 hover:shadow-2xl transition-all relative overflow-hidden"
          >
        <div className="absolute right-4 top-1/2 -translate-y-1/2">
        <div className="w-16 h-16 rounded-full bg-white bg-opacity-30 flex items-center justify-center backdrop-blur-sm">
          <Play className="w-8 h-8 text-white fill-white" />
        </div>
    </div>
    <div className="pr-20">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-2xl">🎥</span>
        <span className="text-white text-xs font-semibold uppercase tracking-wide">Featured Video</span>
      </div>
      <h4 className="text-white text-xl font-bold mb-1">How Addiction Starts</h4>
      <p className="text-white text-sm opacity-90">Understanding the beginning is the first step to prevention</p>
    </div>
  </button>
</div>

        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 shadow-lg border border-white border-opacity-20">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="w-6 h-6 text-yellow-300" />
              <h3 className="text-white text-lg font-semibold">Did You Know?</h3>
            </div>
            <div className="space-y-3">
              {facts.map((fact, idx) => (
                <div key={idx} className="flex gap-3">
                  <span className="text-white text-lg">•</span>
                  <p className="text-white text-sm opacity-95 leading-relaxed">{fact}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Chatbot Window */}
      {chatOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
          <div className="w-full max-w-2xl h-[600px] bg-white rounded-3xl shadow-2xl flex flex-col overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button 
                  onClick={handleBackToHome}
                  className="w-10 h-10 rounded-full bg-white bg-opacity-20 hover:bg-opacity-30 flex items-center justify-center transition-all"
                >
                  <ArrowLeft className="w-5 h-5 text-white" />
                </button>
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-white bg-opacity-30 flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">MindAware Support</h3>
                    <p className="text-white text-xs opacity-90">
                      {selectedMood !== null ? `Supporting you - feeling ${moods[selectedMood].label.toLowerCase()}` : 'Always here for you'}
                    </p>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setChatOpen(false)}
                className="w-8 h-8 rounded-full bg-white bg-opacity-20 hover:bg-opacity-30 flex items-center justify-center transition-all"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[75%] rounded-2xl px-4 py-3 ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                        : 'bg-white text-gray-800 shadow-md'
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{msg.content}</p>
                    
                    {/* ✅ Timestamp */}
                    <p className={`text-xs mt-2 ${
                      msg.role === 'user' ? 'text-white opacity-70' : 'text-gray-400'
                    }`}>
                      {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                    </p>

                    {/* Render meta note if available */}
                    {msg.meta && msg.meta.note && (
                      <p className="text-xs text-gray-500 mt-2">{msg.meta.note}</p>
                    )}

                    {/* Render suggested action buttons */}
                    {msg.meta && msg.meta.actions && msg.meta.actions.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {msg.meta.actions.map((action, aidx) => (
                          <button
                            key={aidx}
                            onClick={() => {
                              if (action.target === 'breathing') {
                                setChatOpen(false);
                                setCurrentScreen('breathing');
                                logActivity('chat_action', 'Started breathing from chat', 'Wind');
                              } else if (action.target === 'music') {
                                setChatOpen(false);
                                setCurrentScreen('music');
                                logActivity('chat_action', 'Opened music from chat', 'Music');
                              } else if (action.target === 'grounding') {
                                setChatOpen(false);
                                setCurrentScreen('grounding');
                                logActivity('chat_action', 'Opened grounding from chat', 'Wind');
                              } else if (action.target === 'call') {
                                // no-op here; we can open emergency modal
                                setShowEmergencyModal(true);
                              }
                            }}
                            className="px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-sm hover:opacity-90"
                          >
                            {action.label}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Render emergency contact box */}
                    {msg.meta && msg.meta.emergency && (
                      <div className="mt-3 p-3 rounded-lg bg-red-50 border border-red-200">
                        <p className="text-sm text-red-700 font-semibold">If you are in immediate danger, please call emergency services now.</p>
                        <div className="mt-2 flex gap-2 flex-wrap">
                          {(msg.meta.emergencyContacts || []).map((c, ci) => (
                            <a key={ci} href={c.tel} className="px-3 py-1 rounded-full bg-red-600 text-white text-sm">{c.label}</a>
                          ))}
                          <button onClick={() => setShowEmergencyModal(true)} className="px-3 py-1 rounded-full bg-white text-red-600 border border-red-600 text-sm">More</button>
                        </div>
                      </div>
                    )}

                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white rounded-2xl px-4 py-3 shadow-md">
                    <div className="flex items-center gap-3">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                        <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                        <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                      </div>
                      <span className="text-sm text-gray-500 font-medium">MindAware is thinking...</span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-4 bg-white border-t border-gray-200">
              {/* ✅ Quick Action Buttons */}
              <div className="flex gap-2 mb-3 flex-wrap">
                <button
                  onClick={() => setInputMessage("I'm having strong cravings right now")}
                  className="px-3 py-2 bg-red-50 text-red-600 rounded-full text-sm font-medium hover:bg-red-100 transition-all border border-red-200"
                >
                  🚨 Cravings
                </button>
                <button
                  onClick={() => setInputMessage("I feel very stressed and overwhelmed")}
                  className="px-3 py-2 bg-yellow-50 text-yellow-700 rounded-full text-sm font-medium hover:bg-yellow-100 transition-all border border-yellow-200"
                >
                  😰 Stressed
                </button>
                <button
                  onClick={() => setInputMessage("My friends are pressuring me to try drugs")}
                  className="px-3 py-2 bg-orange-50 text-orange-600 rounded-full text-sm font-medium hover:bg-orange-100 transition-all border border-orange-200"
                >
                  👥 Peer Pressure
                </button>
                <button
                  onClick={() => setInputMessage("Motivate me to stay clean today")}
                  className="px-3 py-2 bg-green-50 text-green-600 rounded-full text-sm font-medium hover:bg-green-100 transition-all border border-green-200"
                >
                  💪 Motivation
                </button>
                <button
                  onClick={() => setInputMessage("Tell me about how addiction works")}
                  className="px-3 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-medium hover:bg-blue-100 transition-all border border-blue-200"
                >
                  📚 Learn
                </button>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-800"
                />
                <button
                  onClick={handleSendMessage}
                  className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white hover:shadow-lg transition-all"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Emergency Modal */}
      {showEmergencyModal && (
        <div className="fixed inset-0 z-40 flex items-center justify-center">
          <div className="absolute inset-0 bg-black opacity-50" onClick={() => setShowEmergencyModal(false)} />
          <div className="relative bg-white rounded-lg w-11/12 max-w-md p-6 z-50">
            <h3 className="text-lg font-semibold text-red-600">Immediate Help</h3>
            <p className="text-sm text-gray-700 mt-2">If you are in immediate danger, call your local emergency number right away.</p>
            <div className="mt-4 flex flex-col gap-2">
              <a href="tel:911" className="px-4 py-2 bg-red-600 text-white rounded text-center">Call Emergency Services (911)</a>
              <a href="tel:988" className="px-4 py-2 bg-gray-800 text-white rounded text-center">Suicide & Crisis Lifeline (988)</a>
              <a href="tel:+18002738255" className="px-4 py-2 bg-gray-700 text-white rounded text-center">US SAMHSA 24/7 Helpline</a>
            </div>
            <div className="mt-4 flex justify-end">
              <button onClick={() => setShowEmergencyModal(false)} className="px-3 py-1 rounded bg-gray-100">Close</button>
            </div>
          </div>
        </div>
      )}

      <button 
        onClick={openChatWithMood}
        className="fixed bottom-24 right-6 w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 shadow-2xl flex items-center justify-center text-white hover:scale-110 transition-transform z-30 border-2 border-white border-opacity-30"
      >
        <MessageCircle className="w-8 h-8" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
      </button>

      {/* Bottom Navigation */}
<div className="fixed bottom-0 left-0 right-0 bg-white bg-opacity-20 backdrop-blur-lg border-t border-white border-opacity-20 z-20">
        <div className="flex justify-around items-center px-4 py-3">
          <button className="flex flex-col items-center gap-1 text-white">
            <div className="w-10 h-10 rounded-full bg-white bg-opacity-30 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
              </svg>
            </div>
            <span className="text-xs font-medium">Home</span>
          </button>
          
          <button 
            onClick={() => setCurrentScreen('activity')}
            className="flex flex-col items-center gap-1 text-white opacity-60"
>
            <div className="w-10 h-10 rounded-full flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 6v6l4 2"/>
              </svg>
            </div>
            <span className="text-xs font-medium">Activity</span>
         </button>

          <button 
            onClick={() => setCurrentScreen('relax')}
            className="flex flex-col items-center gap-1 text-white opacity-60"
          >
            <div className="w-10 h-10 rounded-full flex items-center justify-center">
              <Wind className="w-5 h-5" />
            </div>
            <span className="text-xs font-medium">Relax</span>
          </button>

           <button 
  onClick={() => setCurrentScreen('vr')}
  className="flex flex-col items-center gap-1 text-white opacity-60"
>
  <div className="w-10 h-10 rounded-full flex items-center justify-center">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="7" width="20" height="10" rx="2"/>
      <path d="M6 7V5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v2"/>
      <circle cx="9" cy="12" r="1.5"/>
      <circle cx="15" cy="12" r="1.5"/>
    </svg>
  </div>
  <span className="text-xs font-medium">VR</span>
</button>
          
          <button 
  onClick={() => {
    if (isLoggedIn) {
      setCurrentScreen('settings');
    } else {
      alert('Please login first to view your profile');
      setCurrentScreen('auth');
    }
  }}
  className="flex flex-col items-center gap-1 text-white opacity-60"
>
  <div className="w-10 h-10 rounded-full flex items-center justify-center">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
      <circle cx="12" cy="7" r="4"/>
    </svg>
  </div>
  <span className="text-xs font-medium">Profile</span>
</button>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-25px) translateX(15px);
          }
          50% {
            transform: translateY(-15px) translateX(-15px);
          }
          75% {
            transform: translateY(-35px) translateX(8px);
          }
        }
      `}</style>
    </div>
  );
}