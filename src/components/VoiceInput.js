import React, { useEffect, useRef, useState } from 'react';

// Web Speech API (SpeechRecognition). Works in Chrome and Edge.
// Firefox does not support it yet, so we show a message there instead.
// `lang` is 'en-US' (English) or 'bn-BD' (Bangla).
const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

function VoiceInput({ lang, onResult }) {
  const [listening, setListening] = useState(false);
  const [error, setError] = useState('');
  const recognitionRef = useRef(null);

  // Stop listening if the component unmounts mid-speech
  useEffect(() => {
    return () => {
      if (recognitionRef.current) recognitionRef.current.abort();
    };
  }, []);

  if (!SpeechRecognition) {
    return (
      <span className="voice-unsupported">
        🎙️ Voice input is not supported in this browser — please use Chrome
        or Edge.
      </span>
    );
  }

  const startListening = () => {
    const recognition = new SpeechRecognition();
    recognition.lang = lang;
    recognition.interimResults = true; // show words live while speaking
    recognition.continuous = false; // stop after one sentence
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((result) => result[0].transcript)
        .join('');
      const isFinal = event.results[event.results.length - 1].isFinal;
      onResult(transcript, isFinal);
    };

    recognition.onerror = (event) => {
      if (event.error === 'not-allowed') {
        setError('Microphone blocked — please allow microphone access.');
      } else if (event.error === 'no-speech') {
        setError('No speech heard — please try again.');
      } else if (event.error !== 'aborted') {
        setError(`Voice error: ${event.error}`);
      }
      setListening(false);
    };

    recognition.onend = () => setListening(false);

    recognitionRef.current = recognition;
    setError('');
    setListening(true);
    recognition.start();
  };

  const stopListening = () => {
    if (recognitionRef.current) recognitionRef.current.stop();
    setListening(false);
  };

  return (
    <span className="voice-wrap">
      <button
        type="button"
        className={listening ? 'voice-btn listening' : 'voice-btn'}
        onClick={listening ? stopListening : startListening}
        title={listening ? 'Tap to stop' : 'Tap and speak your task'}
      >
        {listening ? '⏹️ Listening… tap to stop' : '🎙️ Speak'}
      </button>
      {error && <span className="voice-error">{error}</span>}
    </span>
  );
}

export default VoiceInput;
