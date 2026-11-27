// Components
import Header from '@/components/layout/header/Header.jsx';
import Home from '@/pages/home/Home.jsx';
import Footer from '@/components/layout/footer/Footer.jsx';

function App () {
  return (
    <div className='app'>
      <Header/>

      <main>
        <Home/>
      </main>

      <Footer/>
    </div>
  )
}

export default App;