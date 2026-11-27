// CSS
import './Abilities.css';

// Images
import htmlicon from '@/assets/icons/html.png';
import cssicon from '@/assets/icons/css-3.png';
import bootstrapicon from '@/assets/icons/bootstrap.png';
import reacticon from '@/assets/icons/react.png';
import giticon from '@/assets/icons/git.png';
import elipsee3logoicon from '@/assets/icons/elipsee3logo.png';
import photoshopicon from '@/assets/icons/photoshop.png';
import officeicon from '@/assets/icons/office.png';

function Abilities () {
    return (
        <div className="abilities">
            <h2>MINHAS HABILIDADES</h2>

            <div className="abilities-icons">
                <ul className="list">
                    <li><img src={htmlicon} alt="Ícone do HTML" title="Ícone do HTML"/>HTML</li>
                    <li><img src={cssicon} alt="Ícone do CSS" title="Ícone do CSS"/>CSS</li>
                    <li><img src={bootstrapicon} alt="Ícone do Bootstrap" title="Ícone do Bootstrap"/>Bootstrap V5.0</li>
                    <li><img src={reacticon} alt="Ícone do React" title="Ícone do React"/>React</li>
                    <li><img src={giticon} alt="Ícone do Git" title="Ícone do Git"/>Git</li>
                    <li><img src={elipsee3logoicon} alt="Logo do Elipse E3" title="Logo do Elipse E3"/>Elipse E3</li>
                    <li><img src={photoshopicon} alt="Logo do Photoshop" title="Logo do Photoshop"/>Photoshop</li>
                    <li><img src={officeicon} alt="Ícone do Pacote Office" title="Ícone do Pacote Office"/>Pacote Office</li>
                </ul>
            </div>
        </div>
    )
}

export default Abilities;