import React from 'react';

// O "props" permite que você passe o título e a imagem de cada projeto depois
export default function ProjectCard({ title, description, imageLink, repoLink }) {
  return (
    <div style={{ 
      border: '1px solid #ddd', 
      borderRadius: '8px', 
      padding: '15px', 
      margin: '10px',
      maxWidth: '300px' 
    }}>
      {/* Acessibilidade: O "alt" descreve a imagem para leitores de tela */}
      <img 
        src={imageLink || "https://via.placeholder.com/150"} 
        alt={`Screenshot do projeto ${title}`} 
        style={{ width: '100%', borderRadius: '4px' }}
      />
      
      <h3 style={{ marginTop: '10px' }}>{title}</h3>
      <p style={{ fontSize: '14px', color: '#666' }}>{description}</p>
      
      <a 
        href={repoLink} 
        target="_blank" 
        rel="noopener noreferrer"
        style={{ color: '#007bff', textDecoration: 'none', fontWeight: 'bold' }}
      >
        Ver no GitHub →
      </a>
    </div>
  );
}