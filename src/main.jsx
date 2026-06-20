import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import HTMLFlipBook from "react-pageflip";
import { MapPin, MessageCircle, RotateCcw, Volume2, VolumeX, Heart } from "lucide-react";
import "./styles.css";

const images = {
  front: "/invitation/P&Y Front.png",
  insideLeft: "/invitation/P&Y Inside Left.png",
  insideRight: "/invitation/P&Y Inside Right.png",
  back: "/invitation/P&Y Back.png",
};

const MAP_LINK =
  "https://maps.google.com/?q=Deja+blu+Thambankadavu+Beach+Road+Vadanappally+Kerala+680569";

const WHATSAPP_LINK =
  "https://wa.me/94771270335?text=Congratulations%20Pithushan%20%26%20Yathurshini";

function App() {
  const [opened, setOpened] = useState(false);
  const [music, setMusic] = useState(false);

  return (
    <main className="app">
      <audio id="bgMusic" loop>
        <source src="/music.mp3" type="audio/mpeg" />
      </audio>

      <div className="bg-glow"></div>
      <div className="floating-flower flower-1">🌸</div>
      <div className="floating-flower flower-2">💐</div>
      <div className="floating-flower flower-3">🌺</div>

      <button
        className="music-btn"
        onClick={() => {
          const audio = document.getElementById("bgMusic");
          if (!music) {
            audio?.play().catch(() => {});
            setMusic(true);
          } else {
            audio?.pause();
            setMusic(false);
          }
        }}
      >
        {music ? <Volume2 size={18} /> : <VolumeX size={18} />}
      </button>

      {!opened ? (
        <section className="envelope-screen">
          <p className="small-title">You are warmly invited</p>

          <div className="envelope" onClick={() => setOpened(true)}>
            <div className="envelope-flap"></div>
            <div className="envelope-body">
              <img src={images.front} alt="Wedding invitation cover" />
            </div>
            <div className="wax-seal">
              <Heart size={24} fill="currentColor" />
            </div>
          </div>

          <h1>Pithushan & Yathurshini</h1>
          <p className="subtitle">Tap the invitation to open</p>

          <button className="open-btn" onClick={() => setOpened(true)}>
            Open Invitation
          </button>
        </section>
      ) : (
        <section className="book-screen">
          <div className="book-header">
            <p>Avalin Avan</p>
            <h1>Pithushan & Yathurshini</h1>
          </div>

          <HTMLFlipBook
            width={420}
            height={590}
            size="stretch"
            minWidth={300}
            maxWidth={460}
            minHeight={430}
            maxHeight={650}
            showCover={true}
            mobileScrollSupport={true}
            className="flip-book"
          >
            <div className="page cover-page">
              <img src={images.front} alt="Front cover" />
            </div>

            <div className="page">
              <img src={images.insideLeft} alt="Inside left" />
            </div>

            <div className="page">
              <img src={images.insideRight} alt="Inside right" />
            </div>

            <div className="page back-page">
              <img src={images.back} alt="Back cover" />
            </div>
          </HTMLFlipBook>

          <div className="swipe-hint">
          <div className="hand">👆</div>
          <span>Swipe to turn pages</span>
          </div>

          <p className="hint">Swipe or drag the page corner</p>

          <div className="actions">
            <a href={MAP_LINK} target="_blank" rel="noreferrer">
              <MapPin size={18} /> Location
            </a>

            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
              <MessageCircle size={18} /> RSVP
            </a>

            <button onClick={() => setOpened(false)}>
              <RotateCcw size={18} /> Close
            </button>
          </div>
        </section>
      )}
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);