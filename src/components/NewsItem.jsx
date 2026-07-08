import React from 'react';

const NewsItem = ({ title, url, by, score }) => {
  return (
    <div style={{ border: '1px solid #777', padding: '15px', margin: '10px 0', borderRadius: '8px' }}>
      <h3 style={{ margin: '0 0 10px 0' }}>{title}</h3>
      <p style={{ margin: '5px 0', fontSize: '14px' }}>Autor: {by} | Puntuación de seguridad: {score}</p>
      {url && (
        <a href={url} target="_blank" rel="noopener noreferrer" style={{ color: '#007bff' }}>
          Leer fuente original
        </a>
      )}
    </div>
  );
};

export default NewsItem;