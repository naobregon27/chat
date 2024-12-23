import { useState } from 'react';
import './home.css'; // Asumiendo que tienes un archivo CSS para los estilos
import Chat from "../../componente/chat/Chat"; // Importa tu componente Chat

// eslint-disable-next-line react/prop-types
function Home({ setUsername }) {
  const [localUsername, setLocalUsername] = useState('');
  const [showModal, setShowModal] = useState(false);

  const handleChat = () => {
    if (localUsername.trim() !== '') {
      setUsername(localUsername);
      setShowModal(true);
    } else {
      alert('Por favor, ingresa tu nombre');
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  return (
    <div className="home-container">
      <input
        type="text"
        value={localUsername}
        onChange={(e) => setLocalUsername(e.target.value)}
        placeholder="Ingresa tu nombre"
        className="input-field"
      />
      <button onClick={handleChat} className="chat-button">Chat</button>

      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <span className="close-button" onClick={handleCloseModal}>&times;</span>
            <Chat username={localUsername} />
            <button className="close-modal-button" onClick={handleCloseModal}>Cerrar</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
