// CSS
import './Projects.css';

// Images
import gamespictures from '@/assets/projects/gamespictures.png';
import lanchonete from '@/assets/projects/lanchonete.png';
import netflix from '@/assets/projects/netflix.jpeg';
import novacode from '@/assets/projects/novacode.png';
import lvrcine from '@/assets/projects/lvrcine.png';

import elipseproject1 from '@/assets/projects/elipseproject1.png';
import elipseproject2 from '@/assets/projects/elipseproject2.png';

function Projects() {
    return (
        <div className='projects'>
            <h2 style={{marginBottom: 14}}>PROJETOS</h2>

            <div className='containerprojects'>
                <h3 style={{color: 'aqua'}}>WEBSITES</h3>

                <div className="project">
                    <h3>GAMES PICTURES</h3>
                    <img src={gamespictures} className='projectimg' alt="Projeto WebSite Games Pictures" title="Projeto WebSite Games Pictures"/>
                    <p>Projeto de aprimoramento de conhecimentos - (2026)</p>
                    <p>Acesse o site - <a href="https://viniciusborgescosta.github.io/GamesPictures/" target="_blank">https://viniciusborgescosta.github.io/GamesPictures/</a></p>
                </div>

                <div className="project">
                    <h3>TCC Lanchonete</h3>
                    <img src={lanchonete} className='projectimg' alt="TCC Lanchonete" title="TCC Lanchonete"/>
                    <p>Projeto de TCC Lanchonete da Escolinha Digital - (2026)</p>
                    <p>Acesse o site - <a href="https://viniciusborgescosta.github.io/TCCLanchonete/" target="_blank">https://viniciusborgescosta.github.io/TCCLanchonete/</a></p>
                </div>

                <div className="project">
                    <h3>NETFLIX</h3>
                    <img src={netflix} className='projectimg' alt="Projeto WebSite inspirado na Netflix" title="Projeto WebSite inspirado na Netflix"/>
                    <p>Projeto inspirado na Netflix - Escolinha Digital Paranoá (2026)</p>
                </div>

                <div className="project">
                    <h3>LOJA DE BOLOS NOVA CODE</h3>
                    <img src={novacode} className='projectimg' alt="Projeto WebSite loja de bolos (Nova Code)" title="Projeto WebSite loja de bolos (Nova Code)"/>
                    <p>Projeto loja de bolos Nova Code - TCC SENAI (2025)</p>
                </div>

                <div className="project">
                    <h3>LVRCINE - ESCOLAS LITERÁRIAS</h3>
                    <img src={lvrcine} className='projectimg' alt="Atividade WebSite de Língua Portuguesa (Escolas Literárias)" title="Atividade WebSite de Língua Portuguesa (Escolas Literárias)"/>
                    <p>Atividade de Língua Portuguesa - Escolas Literárias (2024)</p>
                </div>
            </div>

            <div className='containerprojects'>
                <h3 style={{color: 'aqua'}}>ELIPSE E3</h3>

                <div className="project">
                    <h3>SIMULAÇÃO SISTEMA SUPERVISÓRIO - Imagem 1</h3>
                    <img src={elipseproject1} className='projectimg' alt="Projeto Elipse E3" title="Projeto com todos os meus conhecimentos adquiridos sobre o Elipse E3 - (2026)"/>
                    <p>Projeto com todos os meus conhecimentos adquiridos sobre o Elipse E3 - (2026)</p>
                </div>

                <div className="project">
                    <h3>SIMULAÇÃO SISTEMA SUPERVISÓRIO - Imagem 2</h3>
                    <img src={elipseproject2} className='projectimg' alt="Projeto Elipse E3" title="Projeto com todos os meus conhecimentos adquiridos sobre o Elipse E3 - (2026)"/>
                    <p>Projeto com todos os meus conhecimentos adquiridos sobre o Elipse E3 - (2026)</p>
                </div>

                <div className="project">
                    <p>Confira mais detalhes sobre o projeto <b style={{color: 'aqua'}}>Elipse E3 - Simulação Sistema Supervisório</b> acessando o link abaixo:</p>
                    <a href="https://youtu.be/6LhjjGJUaKM" target="_blank">https://youtu.be/6LhjjGJUaKM</a>
                </div>
            </div>
        </div>
    )
}

export default Projects;