import React from 'react';

export default function Header() {
  return (
    <header style={{ padding: '1rem', background: '#2c3e50', color: 'white' }}>
      <nav>
        <h2 style={{ display: 'inline' }}>Meu Portfólio</h2>
        <ul style={{ float: 'right', display: 'flex', gap: '15px', listStyle: 'none' }}>
          <li>Home</li>
          <li>Projetos</li>
          <li>Contato</li>
        </ul>
      </nav>
    </header>
  );
}