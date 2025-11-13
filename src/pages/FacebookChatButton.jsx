import React from 'react';
import './FacebookChatButton.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

const FacebookChatButton = () => {
  const openMessenger = () => {
    window.open('https://m.me/61557471844647', '_blank');
  };

  return (
    <button className="chat-button" onClick={openMessenger}>
       <i className="bi bi-messenger fs-4"></i>
    </button>
  );
};

export default FacebookChatButton;
