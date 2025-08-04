import React, { useState } from 'react';

function App() {
  const [recipients, setRecipients] = useState('');
  const [prompt, setPrompt] = useState('');
  const [generatedEmail, setGeneratedEmail] = useState('');
  const [editedEmail, setEditedEmail] = useState('');
  const [message, setMessage] = useState('');

  const generateEmail = async () => {
    const response = await fetch('http://localhost:5000/generate-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt }),
    });
    const data = await response.json();
    setGeneratedEmail(data.email);
    setEditedEmail(data.email);
  };

  const sendEmail = async () => {
    const recipientList = recipients.split(',').map(r => r.trim()).filter(Boolean);
    const response = await fetch('http://localhost:5000/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ recipients: recipientList, emailBody: editedEmail }),
    });
    const data = await response.json();
    if (response.ok) {
      setMessage('Email sent successfully!');
    } else {
      setMessage('Failed to send email');
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: 'auto', padding: 20 }}>
      <h2>AI Email Sender</h2>
      <input
        type="text"
        placeholder="Enter recipients (comma separated)"
        value={recipients}
        onChange={(e) => setRecipients(e.target.value)}
        style={{ width: '100%', marginBottom: 10 }}
      />
      <textarea
        placeholder="Enter email prompt"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        rows={3}
        style={{ width: '100%', marginBottom: 10 }}
      />
      <button onClick={generateEmail}>Generate Email</button>
      <textarea
        value={editedEmail}
        onChange={(e) => setEditedEmail(e.target.value)}
        rows={10}
        style={{ width: '100%', marginTop: 10 }}
      />
      <