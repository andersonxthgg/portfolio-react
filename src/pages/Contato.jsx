import React from 'react';

export default function Contato() {
  return (
    <main style={{ padding: '20px' }}>
      <h1>Entre em Contato</h1>
      <p>Sinta-se à vontade para me mandar uma mensagem!</p>
      
      <form style={{ display: 'flex', flexDirection: 'column', maxWidth: '400px', gap: '10px' }}>
        <label htmlFor="nome">Nome:</label>
        <input type="text" id="nome" placeholder="Seu nome" required />
        
        <label htmlFor="email">E-mail:</label>
        <input type="email" id="email" placeholder="seu@email.com" required />
        
        <label htmlFor="mensagem">Mensagem:</label>
        <textarea id="mensagem" rows="5" placeholder="Como posso ajudar?"></textarea>
        
        <button type="submit" style={{ padding: '10px', background: '#2c3e50', color: 'white', border: 'none', cursor: 'pointer' }}>
          Enviar Mensagem
        </button>
      </form>
    </main>
  );
}