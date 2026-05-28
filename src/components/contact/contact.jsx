import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import './contact.css';

emailjs.init('q7dPfP6WUZD0eqII-');

function Contact() {
    const formRef = useRef();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitMessage('');

        try {
            await emailjs.sendForm(
                'service_t1d16tb',
                'template_gfq5ge7',
                formRef.current
            );
            setSubmitMessage('✅ ¡Mensaje enviado correctamente!');
            formRef.current.reset();
            setTimeout(() => setSubmitMessage(''), 4000);
        } catch (error) {
            setSubmitMessage('❌ Error al enviar. Intenta de nuevo.');
            console.error('Error:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id='contacto' className='formContact'>
            <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="form"
            >
                <div className="form-container">
                    <h2 className="form-title">Contáctame</h2>

                    <input
                        type="text"
                        className="form-input"
                        placeholder="Nombre"
                        name="from_name"
                        required
                    />

                    <input
                        type="email"
                        className="form-input"
                        placeholder="Email"
                        name="from_email"
                        required
                    />

                    <textarea
                        className="form-input form-input--message"
                        placeholder="Mensaje"
                        name="message"
                        required
                    ></textarea>

                    <button
                        type="submit"
                        className="form-cta"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? 'Enviando...' : 'Enviar'}
                    </button>

                    {submitMessage && (
                        <p className="form-message">{submitMessage}</p>
                    )}
                </div>
            </form>
        </section>
    );
}

export default Contact;

