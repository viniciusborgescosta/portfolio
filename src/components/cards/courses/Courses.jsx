// Css
import './Courses.css';

// Images
import elipseicon from '@/assets/courses/elipse.jpg';
import datawakeicon from '@/assets/courses/datawake.jfif';
import santandericon from '@/assets/courses/santanderopenacademy.jpg';
import sestsenaticon from '@/assets/courses/sestsenat.jpg';
import fundacaobradescoicon from '@/assets/courses/fundacaobradesco.png';

function Courses() {
    return (
        <div className="courses">
            <h2>CURSOS</h2>

            <div className='divcourses'>
                <div className="course">
                    <img src={elipseicon} alt="Logo do Elipse Software" title='Logo do Elipse Software' className='courseimg' />
                    <h3>Elipse Software</h3>
                    <ul>
                        <li>Minicurso Elipse E3 versão 6.8</li>
                        <li>Elipse Mobile</li>
                        <li>Sistemas Supervisórios</li>
                        <li>VBScript no Elipse E3</li>
                        <li>Driver Modbus Master</li>
                    </ul>
                </div>

                <div className="course">
                    <img src={datawakeicon} alt="Logo da DataWake" title='Logo da DataWake' className='courseimg' />
                    <h3>Escola Digital - Paranoá Data Wake</h3>
                    <ul>
                        <li>Programação (HTML, CSS, JavaScript, Python, React)</li>
                    </ul>
                </div>

                <div className="course">
                    <img src={santandericon} alt="Logo do Santander" title='Logo do Santander' className='courseimg' />
                    <h3>Santander Open Academy</h3>
                    <ul>
                        <li>Power BI</li>
                        <li>Storytelling para Marketing Digital</li>
                    </ul>
                </div>

                <div className="course">
                    <img src={sestsenaticon} alt="Logo do Sest Senat" title='Logo do Sest Senat' className='courseimg' />
                    <h3>Sest Senat</h3>
                    <ul>
                        <li>Educação Financeira</li>
                    </ul>
                </div>

                <div className="course">
                    <img src={fundacaobradescoicon} alt="Logo da Fundação Bradesco" title='Logo da Fundação Bradesco' className='courseimg' />
                    <h3>Fundação Bradesco - Escola Virtual</h3>
                    <ul>
                        <li>Como Conseguir um Novo Emprego</li>
                        <li>Crie um site simples usando HTML, CSS e JavaScript</li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Courses;