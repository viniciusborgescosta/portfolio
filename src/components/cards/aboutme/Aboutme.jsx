// CSS
import './Aboutme.css';

// Images
import meyoung from '@/assets/personal/meyoung.jpg';

function Aboutme () {
    return (
        <div className="aboutme">
            <h2>SOBRE MIM</h2>

            <details>
                <summary><h2>clique aqui!</h2></summary>
                <div className="content">
                    <p>
                        Olá! Eu sou o Vinícius Borges da Costa e moro no Brasil. Sou formado no curso técnico de
                        Desenvolvimento de Sistemas pelo SENAI, aprendi muito desde o início do curso, não só adquiri habilidades 
                        técnicas, mas também habilidades interpessoais. Habilidades essas que com certeza me ajudarão daqui em 
                        diante. Embora tenho finalizado o curso, tenho certeza que aprenderei ainda mais com as experiências que 
                        virão pela frente.
                    </p>

                    <p>
                        Recentemente concluí o curso de programação na Escolinha Digital da empresa Paranoá, onde, além de rever
                        os conteúdos aprendidos no SENAI, tive meu primeiro contato com Python e com React.
                    </p>

                    <p>
                        Hoje estou trabalhando como estagiário em automação na empresa Paranoá Indústria de Borracha Ltda e comecei
                        minha graduação em Tecnologia em Análise e Desenvolvimento de Sistemas na Uninove na modalidade EAD.
                    </p>

                    <p>
                        Durante todo meu contato com a tecnologia, edição de imagens é outra coisa que chamou a minha atenção. 
                        Assim, pude notar minha facilidade em aprender coisas relacionadas a essa área.
                    </p>

                    <p>
                        Aqui abaixo deixei alguns dos meus projetos que desenvolvi até o momento, sinta-se à vontade para dar uma 
                        olhada neles!
                    </p>

                    <div className="content-img">
                        <img src={meyoung} alt="Minha foto de quando era pequeno" title="Minha foto de quando era pequeno" />
                    </div>
                </div>
            </details>
        </div>
    )
}

export default Aboutme;