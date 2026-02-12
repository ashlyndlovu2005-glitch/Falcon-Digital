import { FaEnvelope, FaGlobe, FaLock, FaPhone } from "react-icons/fa";
import "./contact.css";

export default function Contact() {
    return (
        <div className="contact-page">
            <div className="contact-hero">
                <h1>Contact Falcon</h1>
                <p>We don’t chase clients. We work with those who think bigger.</p>
            </div>

            <div className="contact-grid">
                <div className="contact-card">
                    <FaEnvelope />
                    <h3>Email</h3>
                    <span>ashlyndlovu@gmail.com</span>
                </div>
                <div className="contact-card">
                    <FaPhone />
                    <h3>Phone</h3>
                    <span>0782576106</span>
                </div>

                <div className="contact-card">
                    <FaGlobe />
                    <h3>Global Reach</h3>
                    <span>Zimbabwe • Africa • Worldwide</span>
                </div>

                <div className="contact-card">
                    <FaLock />
                    <h3>Private Contracts</h3>
                    <span>Enterprise & Government Systems</span>
                </div>
            </div>
        </div>
    );
}
