// CSS
import './Presentation.css';

// Images
import profilepicture from '@/assets/personal/profilepicture.png';

import github from '@/assets/icons/github.png';
import linkedin from '@/assets/icons/linkedin.png';
import gmail from '@/assets/icons/gmail.png';
import instagram from '@/assets/icons/instagram.png';

function Presentation() {
    return (
        <div className="divpresentation">
            <div className="presentationimg">
                <img src={profilepicture} alt="Foto de perfil" title="Foto de perfil" />
            </div>

            <div className="presentationtext">
                <h2>Olá, me chamo Vinícius Costa</h2>
                <p>Sou estudante, desenvolvedor Front-End e programador Elipse E3</p>
            </div>

            <div className="socialmedia">
                <a href="https://github.com/ViniBoyJr" target="_blank">
                    <img src={github} alt="Meu perfil do GitHub" title="Meu perfil do GitHub" />
                </a>

                <a href="https://www.linkedin.com/in/viniciusborgesdacosta?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank">
                    <img src={linkedin} alt="Meu perfil do LinkedIn" title="Meu perfil do LinkedIn" />
                </a>

                <a href="#contato">
                    <img src={gmail} alt="Meu Gmail" title="Meu Gmail" />
                </a>

                <a href="https://www.instagram.com/vini.c0sta?igsh=bzJjM2Zuc3ZsMjZr" target="_blank">
                    <img src={instagram} alt="Meu perfil do Instagram" title="Meu perfil do Instagram" />
                </a>
            </div>
        </div>
    )
}

export default Presentation;