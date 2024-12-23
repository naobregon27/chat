import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Chat from './componente/chat/Chat';
import Home from './componente/home/home';
import './App.css';

function App() {
  const [username, setUsername] = useState('');

  return (
    <Router>
      <div>
        <br />
        <Routes>
          <Route path="/" element={<HeaderAnimated setUsername={setUsername} />} />
          <Route path="/chat" element={<Chat username={username} />} />
        </Routes>
      </div>
    </Router>
  );
}

// eslint-disable-next-line react/prop-types
const HeaderAnimated = ({ setUsername }) => {
  const [displayText, setDisplayText] = useState('');
  
  useEffect(() => {
    let index = 0;
    let direction = 1;
    let displayText = '';
    const text = '¡Ingresa un nombre de usuario!';
    const typingDelay = 100;

    const interval = setInterval(() => {
      if (direction === 1) {
        displayText += text.charAt(index);
        index++;
        if (index === text.length) {
          direction = -1;
        }
      } else {
        displayText = displayText.slice(0, -1);
        if (displayText === '') {
          direction = 1;
          index = 0;
        }
      }

      setDisplayText(displayText);
    }, typingDelay);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <h1 className="header-animated">{displayText}</h1>
      <Home setUsername={setUsername} />
    </>
  );
};

export default App;
