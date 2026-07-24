import React, { useState, useRef, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { processPrompt } from '../store/complaintSlice';

export default function RightPanel() {
  const [inputPrompt, setInputPrompt] = useState('');
  const fileInputRef = useRef(null);
  const messagesEndRef = useRef(null);
  
  const dispatch = useDispatch();
  const { chatHistory, loading, loadingType } = useSelector((state) => state.complaint);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory, loading]);

  const handleSend = () => {
    if (!inputPrompt.trim()) return;
    dispatch(processPrompt({ prompt: inputPrompt }));
    setInputPrompt('');
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      dispatch(processPrompt({ file }));
    }
    // Clear the input so the same file can be uploaded again if needed
    e.target.value = null;
  };

  return (
    <div className="panel right-panel">
      <div className="panel-header">
        <h2>AI Copilot Assistant</h2>
        <span style={{ fontSize: '0.75rem', color: '#94a3b8', background: 'rgba(255,255,255,0.05)', padding: '0.2rem 0.5rem', borderRadius: '0.25rem' }}>
          Interactive Chat
        </span>
      </div>
      
      <div className="chat-container">
        <div className="chat-messages">
          {chatHistory.map((msg, idx) => (
            <div key={idx} className={`message ${msg.sender}`}>
              {msg.text}
            </div>
          ))}
          {loading && (
            <div className="message ai" style={{ fontStyle: 'italic', color: '#94a3b8' }}>
              {loadingType === 'file' 
                ? 'Uploading and extracting PDF details...' 
                : 'AI is thinking and extracting details...'}
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="chat-input-area">
          <input
            type="file"
            ref={fileInputRef}
            style={{ display: 'none' }}
            onChange={handleFileUpload}
            accept=".pdf,.txt,.eml"
          />
          <button
            className="icon-btn secondary"
            title="Upload PDF or Email document"
            onClick={() => fileInputRef.current?.click()}
          >
            📄
          </button>
          <input
            type="text"
            placeholder="Describe complaint or prompt edit..."
            value={inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <button className="icon-btn" onClick={handleSend}>
            ➔
          </button>
        </div>
      </div>
    </div>
  );
}
