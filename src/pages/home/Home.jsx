// CSS
import './Home.css';

// Components
import Presentation from '@/components/cards/presentation/Presentation';
import Aboutme from '@/components/cards/aboutme/Aboutme.jsx';
import Abilities from '@/components/cards/abilities/Abilities.jsx';
import Projects from '@/components/cards/projects/Projects.jsx';
import Courses from '@/components/cards/courses/Courses.jsx';
import Contact from '@/components/cards/contact/Contact.jsx';

function Home ({ rolarParaSecao }) {
    return (
        <div className='home'>
            <section id='presentation'>
                <Presentation/>
            </section>

            <section id='aboutme'>
                <Aboutme/>
            </section> 

            <section id='abilities'>
                <Abilities/>
            </section>

            <section id='projects'>
                <Projects/>
            </section>

            <section id='courses'>
                <Courses/>
            </section>

            <section id='contact'>
                <Contact/>
            </section>

            <a href="#home" className='voltaraotopo' onClick={(e) => rolarParaSecao(e, 'home')}>VOLTAR AO TOPO</a>
        </div>
    )
}

export default Home;