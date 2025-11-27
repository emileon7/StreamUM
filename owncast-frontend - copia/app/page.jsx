"use client";
import "./globals.css";
import React, { useRef, useEffect } from "react";
import Hls from "hls.js";
import { Home, Tv, MessageSquare, User } from "lucide-react";



const HomePage = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const streamUrl = "http://localhost:8082/hls/stream.m3u8";

    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = streamUrl;
    } else if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(streamUrl);
      hls.attachMedia(video);
    }
  }, []);

  return (
    <main className="app-layout">

  {/* NAVBAR IZQUIERDA */}
  <aside className="sidebar">

    <div className="Logo-stream">
      <img src="/Stream Um.png" alt="logo"/>
    </div>

    <nav className="menu">

  <a href="/" className="menu-item">
    <Home size={22} /> 
    <span>Home</span>
  </a>

  <a href="#live" className="menu-item">
    <Tv size={22} />
    <span>Stream</span>
  </a>

  <a href="#chat" className="menu-item">
    <MessageSquare size={22} />
    <span>Chat</span>
  </a>

  <a href="#about" className="menu-item">
    <User size={22} />
    <span>Sobre mí</span>
  </a>

</nav>

  </aside>

  {/* CONTENIDO PRINCIPAL */}
  <section className="main-content">

    <div className="stream-chat-layout">

      {/* VIDEO */}
      <div className="video-section">
        <div className="video-container">
          <video ref={videoRef} controls autoPlay muted></video>
        </div>
      </div>

      {/* CHAT */}
      <div className="chat-section">
        <div className="chat-header">Chat en vivo</div>

        <div className="chat-body">
          <div className="msg">
            <span className="user">Emily:</span>
            <span className="text">¡Hola a todos!</span>
          </div>
        </div>

        <input type="text" className="chat-input" placeholder="Escribe un mensaje..." />
      </div>

    </div>

  </section>
</main>

  )
}

export default HomePage;