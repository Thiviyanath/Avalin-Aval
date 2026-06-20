import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { MapPin, MessageCircle, CalendarDays, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import './styles.css';

const images = {
  front: '/invitation/P&Y Front.png',
  insideLeft: '/invitation/P&Y Inside Left.png',
  insideRight: '/invitation/P&Y Inside Right.png',
  back: '/invitation/P&Y Back.png',
};

const MAP_LINK = 'https://maps.google.com/?q=Deja+blu+Thambankadavu+Beach+Road+Vadanappally+Kerala+680569+India';
const WHATSAPP_LINK = 'https://wa.me/94771270335?text=Congratulations%20Pithushan%20%26%20Yathurshini!';

function App() {
  const [opened, setOpened] = useState(false);
  const [showBack, setShowBack] = useState(false);
  const [music, setMusic] = useState(false);

  const resetCard = () => {
    setOpened(false);
    setShowBack(false);
  };

  return (
    <main className="page-shell">
      <audio id="bgMusic" loop src="/music.mp3" />
      <div className="glow glow-one" />
      <div className="glow glow-two" />

      <section className="hero-copy">
        <p className="eyebrow">Avalin Avan</p>
        <h1>Pithushan <span>&</span> Yathurshini</h1>
        <p className="subtext">Tap the invitation to open the digital wedding card.</p>
      </section>

      <section className={`book-stage ${opened ? 'is-open' : ''} ${showBack ? 'show-back' : ''}`}>
        {!opened && (
          <button className="closed-card" onClick={() => setOpened(true)} aria-label="Open invitation">
            <img src={images.front} alt="Wedding invitation front cover" />
            <span className="tap-badge">Tap to Open</span>
          </button>
        )}

        {opened && !showBack && (
          <div className="open-book" role="group" aria-label="Opened wedding invitation">
            <div className="book-page left-page">
              <img src={images.insideLeft} alt="Inside left wedding invitation page" />
            </div>
            <div className="book-fold" />
            <div className="book-page right-page">
              <img src={images.insideRight} alt="Inside right wedding invitation page" />
            </div>
          </div>
        )}

        {opened && showBack && (
          <div className="back-card">
            <img src={images.back} alt="Wedding invitation back cover" />
          </div>
        )}
      </section>

      <section className="controls" aria-label="Invitation controls">
        {!opened ? (
          <button className="primary-btn" onClick={() => setOpened(true)}>Open Invitation</button>
        ) : (
          <>
            <button className="soft-btn" onClick={() => setShowBack(!showBack)}>
              {showBack ? 'View Inside' : 'View Back'}
            </button>
            <button className="soft-btn" onClick={resetCard}><RotateCcw size={18} /> Reset</button>
          </>
        )}
        <a className="soft-btn" href={MAP_LINK} target="_blank" rel="noreferrer"><MapPin size={18} /> Location</a>
        <a className="soft-btn" href={WHATSAPP_LINK} target="_blank" rel="noreferrer"><MessageCircle size={18} /> RSVP</a>
        <a className="soft-btn" href="/Avalin-Avan-PY.ics" download><CalendarDays size={18} /> Save Date</a>
        <button className="soft-btn" onClick={() => {
          const audio = document.getElementById('bgMusic');
          if (!audio) return;
          if (music) { audio.pause(); setMusic(false); }
          else { audio.play().then(() => setMusic(true)).catch(() => setMusic(false)); }
        }}>{music ? <VolumeX size={18} /> : <Volume2 size={18} />} Music</button>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
