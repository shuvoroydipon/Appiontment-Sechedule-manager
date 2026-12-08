import React, { useState } from 'react';
import VoiceInput from './VoiceInput';

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  // Voice language: 'en-US' for English, 'bn-BD' for Bangla
  const [voiceLang, setVoiceLang] = useState('en-US');

  const handleSubmit = (e) => {
    e.preventDefault();

    // Form Validation
    if (!title.trim()) {
      setError('Task title cannot be empty!');
      return;
    }

    onAddTask(title.trim());
    setTitle('');
    setError('');
  };

  // Words spoken into the microphone land in the input box.
  // Final results stay there so you can press Add Task to save them.
  const handleVoiceResult = (transcript) => {
    setTitle(transcript);
    if (error) setError('');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <input
          type="text"
          placeholder={
            voiceLang === 'bn-BD'
              ? 'নতুন টাস্ক লিখুন বা মাইকে বলুন...'
              : 'Enter a new task or speak it...'
          }
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError('');
          }}
        />
        <VoiceInput lang={voiceLang} onResult={handleVoiceResult} />
        <button type="submit">Add Task</button>
      </div>
      <div className="form-tools">
        <span className="lang-label">🎙️ Voice language:</span>
        <button
          type="button"
          className={voiceLang === 'en-US' ? 'lang-btn active' : 'lang-btn'}
          onClick={() => setVoiceLang('en-US')}
        >
          English
        </button>
        <button
          type="button"
          className={voiceLang === 'bn-BD' ? 'lang-btn active' : 'lang-btn'}
          onClick={() => setVoiceLang('bn-BD')}
        >
          বাংলা
        </button>
        <span className="voice-hint">
          {voiceLang === 'bn-BD'
            ? 'বাংলা বলুন — লেখা বক্সে আসবে, তারপর Add Task চাপুন'
            : 'Speak in English — it appears in the box, then press Add Task'}
        </span>
      </div>
      {error && <p className="error-msg">{error}</p>}
    </form>
  );
}

export default TaskForm;
