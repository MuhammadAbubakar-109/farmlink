"use client";

import { useState } from "react";

export default function VoiceSearch({ onResult, placeholder = "Search by voice..." }) {
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");

  const SpeechRecognition =
    typeof window !== "undefined" &&
    (window.SpeechRecognition || window.webkitSpeechRecognition);

  let recognition;
  if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "ur-PK"; // Urdu + Pakistan (you can change to "en-PK" for English)
  }

  const startListening = () => {
    if (!recognition) {
      alert("❌ Your browser doesn't support voice recognition. Try Chrome or Edge.");
      return;
    }
    setListening(true);
    recognition.start();

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      setTranscript(text);
      if (onResult) onResult(text);
      setListening(false);
    };

    recognition.onerror = (event) => {
      console.error("Speech error:", event.error);
      setListening(false);
    };

    recognition.onend = () => {
      setListening(false);
    };
  };

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={startListening}
        className={`px-5 py-3 rounded-full font-semibold transition-all ${
          listening
            ? "bg-red-500 animate-pulse text-white"
            : "bg-green-700 hover:bg-green-800 text-white"
        }`}
      >
        {listening ? "🎙️ Listening..." : "🎤 Speak"}
      </button>
      {transcript && (
        <span className="text-gray-700 bg-gray-100 px-3 py-2 rounded-full text-sm">
          "{transcript}"
        </span>
      )}
    </div>
  );
}