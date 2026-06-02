import React, { useState, useEffect } from 'react';

const customStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@900&display=swap');

  .flash-container {
    position: fixed;
    inset: 0;
    background-color: #064e3b;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 99999;
    transition: opacity 0.8s ease;
  }

  .flash-hidden {
    opacity: 0;
    pointer-events: none;
  }

  .brand-reveal {
    text-align: center;
    color: white;
  }

  .flash-logo {
    font-family: 'Montserrat', sans-serif;
    font-size: 5rem;
    font-weight: 900;
    letter-spacing: 4px;
    opacity: 0;
    transform: translateY(20px);
    animation: slideUpFade 0.7s ease forwards;
  }

  .flash-accent {
    color: #eab308;
  }

  .loading-bar-container {
    width: 220px;
    height: 4px;
    background: rgba(255,255,255,0.15);
    margin: 20px auto 0;
    border-radius: 20px;
    overflow: hidden;
  }

  .loading-bar-fill {
    height: 100%;
    width: 0%;
    background: #eab308;
    animation: growProgress 1s linear forwards;
  }

  @keyframes slideUpFade {
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes growProgress {
    to {
      width: 100%;
    }
  }
`;

export default function FlashScreen() {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHide(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <style>{customStyles}</style>

      <div className={`flash-container ${hide ? 'flash-hidden' : ''}`}>
        <div className="brand-reveal">
          <h1 className="flash-logo">
            SKY<span className="flash-accent">LINE</span>
          </h1>

          <p
            className="text-white-50 text-uppercase small mt-3"
            style={{ letterSpacing: '5px' }}
          >
            Premium Exports
          </p>

          <div className="loading-bar-container">
            <div className="loading-bar-fill"></div>
          </div>
        </div>
      </div>
    </>
  );
}