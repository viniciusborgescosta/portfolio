// Css
import './Contact.css';

// Images
import gmailicon from '@/assets/icons/gmail.png';

function Contact () {
    return (
        <div className="contact">
            <h2>CONTATO</h2>

            <div className="divcontact">
                <img src={gmailicon} alt="Logo do Gmail" title="Logo do Gmail"/>
                <p>viniciuscosta072007@gmail.com</p>
            </div>
        </div>
    )
}

export default Contact;