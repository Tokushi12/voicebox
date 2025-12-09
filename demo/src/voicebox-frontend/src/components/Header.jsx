import React from 'react';
import VoiceBoxLogo from './VoiceBoxLogo';

const Header = ({ showSidebar, setShowSidebar }) => {
  return (
    <header className="header">
      <div className="header-left">
        <div className="header-logo">
          <VoiceBoxLogo size={28} className="logo-white" />
        </div>
        <h1 className="header-title">VoiceBox</h1>
      </div>
      <button onClick={() => setShowSidebar(!showSidebar)} className="header-toggle-button">
        ☰
      </button>
    </header>
  );
};

export default Header;