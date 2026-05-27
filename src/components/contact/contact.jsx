import './contact.css';

function Contact() {
    return (
        <section id='contacto' className='formContact'>
            <form
                id="contac"
                className="form"
                action="https://formspree.io/f/mayvypqy"
                method="POST"
                >
                <div className="form-container">
                    <h2 className="form-title">Contáctame</h2>

                    <input
                    type="text"
                    className="form-input"
                    placeholder="Nombre"
                    name="name"
                    required
                    />

                    <input
                    type="email"
                    className="form-input"
                    placeholder="Email"
                    name="_replyto"
                    required
                    />

                    <textarea
                    className="form-input form-input--message"
                    placeholder="Mensaje"
                    name="message"
                    required
                    ></textarea>

                    <input
                    type="submit"
                    value="Enviar"
                    className="form-cta"
                    />
                </div>
                </form>

        </section>
    );
    }


export default Contact;