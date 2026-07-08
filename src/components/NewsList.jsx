import React, { useState, useEffect, useMemo } from 'react';
import NewsItem from './NewsItem';

const NewsList = () => {
  const [news, setNews] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await fetch('https://hacker-news.firebaseio.com/v0/topstories.json');
        const storyIds = await response.json();
        
        const top10Ids = storyIds.slice(0, 10);
        
        const newsPromises = top10Ids.map(async (id) => {
          const storyResponse = await fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`);
          return await storyResponse.json();
        });
        
        const newsDetails = await Promise.all(newsPromises);
        setNews(newsDetails);
      } catch (error) {
        console.error("Error al cargar el radar:", error);
      }
    };

    fetchNews();
  }, []);
 
  const filteredNews = useMemo(() => {
    return news.filter(item => 
      item.title && item.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [news, searchTerm]);

  return (
    <div>
      <input 
        type="text" 
        placeholder="Filtre alertas por palabra clave (ej. security, cloud)..." 
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ width: '95%', padding: '10px', marginBottom: '20px', borderRadius: '5px', border: '1px solid #ccc' }}
      />
      
      {filteredNews.length === 0 ? (
        <p>Cargando radar de noticias...</p>
      ) : (
        filteredNews.map(item => (
          <NewsItem 
            key={item.id} 
            title={item.title} 
            url={item.url} 
            by={item.by} 
            score={item.score} 
          />
        ))
      )}
    </div>
  );
};

export default NewsList;