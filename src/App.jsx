// Components
import Header from '@/components/layout/header/Header.jsx';
import Home from '@/pages/home/Home.jsx';
import Footer from '@/components/layout/footer/Footer.jsx';

function App() {
  const rolarParaSecao = (e, idSecao) => {
    // Impede a alteração da URL
    e.preventDefault();

    const elemento = document.getElementById(idSecao);
    if (elemento) {
      elemento.scrollIntoView({ behavior: 'smooth' });
    }
  };
  return (
    <div className='app' id='home'>
      <Header 
        rolarParaSecao={rolarParaSecao}
      />

      <main>
        <Home 
          rolarParaSecao={rolarParaSecao}
        />
      </main>

      <Footer />
    </div>
  )
}

export default App;