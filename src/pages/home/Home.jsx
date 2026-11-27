// CSS
import './Home.css';

// Components
import Presentation from '@/components/cards/presentation/Presentation';
import Aboutme from '@/components/cards/aboutme/Aboutme.jsx';
import Abilities from '@/components/cards/abilities/Abilities.jsx';
import Projects from '@/components/cards/projects/Projects.jsx';

function Home() {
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
        </div>
    )
}

export default Home;