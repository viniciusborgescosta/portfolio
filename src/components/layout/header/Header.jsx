// CSS
import './Header.css';

function Header () {
    return (
        <header>
            <nav className="menu">
                <h1>VINÍCIUS COSTA</h1>

                <div className="links">
                    <a href="#inicio">INÍCIO</a>
                    <a href="#sobremim">SOBRE MIM</a>
                    <a href="#projetos">PROJETOS</a>
                    <a href="#cursos">CURSOS</a>
                    <a href="#contato">CONTATO</a>
                </div>
            </nav>
        </header>
    )
}

export default Header;