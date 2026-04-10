import React from 'react';
import ProjectCard from '../components/ProjectCard';

export default function Projetos() {
  return (
    <main style={{ padding: '20px' }}>
      <h1>Meus Projetos</h1>
      <p>Confira abaixo alguns dos projetos que desenvolvi:</p>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        <ProjectCard 
          title="EcoShop PWA" 
          description="Loja sustentável com suporte offline e service workers."
          repoLink="https://github.com/andersonxthgg/gerenciamento-estado-Vuex-LojaVirtual.git"
        />
        <ProjectCard 
          title="Gerenciamento Vuex" 
          description="Aplicação de carrinho de compras usando estado global."
          repoLink="https://github.com/andersonxthgg/gerenciamento-estado-Vuex-LojaVirtual.git"
        />
      </div>
    </main>
  );
}