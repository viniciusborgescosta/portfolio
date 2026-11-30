// CSS
import './Header.css';

function Header ({ rolarParaSecao }) {
    return (
        <header>
            <nav className="menu">
                <h1>VINÍCIUS COSTA</h1>

                <div className="links">
                    <a href="#home" onClick={(e) => rolarParaSecao(e, 'home')}>INÍCIO</a>
                    <a href="#aboutme" onClick={(e) => rolarParaSecao(e, 'aboutme')}>SOBRE MIM</a>
                    <a href="#projects" onClick={(e) => rolarParaSecao(e, 'projects')}>PROJETOS</a>
                    <a href="#courses" onClick={(e) => rolarParaSecao(e, 'courses')}>CURSOS</a>
                    <a href="#contact" onClick={(e) => rolarParaSecao(e, 'contact')}>CONTATO</a>
                </div>
            </nav>
        </header>
    )
}

export default Header;