import React, { memo, useState, useCallback } from 'react';

const MessageSection = memo(({ role, companies, candidates, messages, sendMessage }) => {
  const [recipient, setRecipient] = useState(companies?.[0]?.id || candidates?.[0]?.id || 1);
  const [message, setMessage] = useState('');

  const handleSendMessage = useCallback(() => {
    if (message.trim()) {
      sendMessage(role === 1 ? candidates.find(c => c.id === recipient)?.id : recipient);
      setMessage('');
    }
  }, [message, recipient, role, candidates, sendMessage]);

  return (
    <div className="message-section card">
      <div className="card-header">
        <h4 className="mb-0">Messages</h4>
      </div>
      <div className="card-body">
        <div className="mb-3">
          <label className="form-label">Recipient:</label>
          <select 
            className="form-select" 
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
          >
            {role === 2 ? companies?.map(company => (
              <option key={company.id} value={company.id}>{company.title}</option>
            )) : candidates?.map(candidate => (
              <option key={candidate.id} value={candidate.id}>{candidate.name}</option>
            ))}
          </select>
        </div>
        
        <div className="messages-container mb-3" style={{maxHeight: '200px', overflowY: 'auto'}}>
          {messages?.map((msg, index) => (
            <div key={`${msg.message}-${msg.senderName}-${index}`} className="mb-2">
              <strong>{msg.senderName}:</strong>
              <div className="bg-secondary p-2 rounded">{msg.message}</div>
            </div>
          ))}
        </div>
        
        <div className="input-group">
          <input
            type="text"
            className="form-control"
            placeholder="Type your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button className="btn btn-primary" onClick={handleSendMessage}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
});

MessageSection.displayName = 'MessageSection';

export default MessageSection;