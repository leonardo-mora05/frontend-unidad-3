import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import NewsList from './components/NewsList';
import CookieBanner from './components/CookieBanner';

function App() {
  return (
    <div>
      <Header />
      
      <main style={{ minHeight: '70vh', padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center' }}>Últimas Alertas y Noticias</h1>
        <NewsList/>
        <CookieBanner/>
      </main>

      <Footer />
    </div>
  );
}

export default App;
