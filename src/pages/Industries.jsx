import { FaGraduationCap, FaMoneyBillWave, FaShoppingBag, FaHeartbeat } from "react-icons/fa";
import "./industries.css";

export default function Industries() {
    return (
        <div className="industries-page">
            <h1>Industries We Dominate</h1>
            <p className="industries-sub">
                Falcon Digital builds the digital backbone for Africa’s most powerful sectors.
            </p>

            <div className="industries-grid">
                <div className="industry-card edu">
                    <FaGraduationCap />
                    <h3>Education</h3>
                    <span>Schools, universities & e-learning platforms</span>
                </div>

                <div className="industry-card finance">
                    <FaMoneyBillWave />
                    <h3>Finance</h3>
                    <span>Payments, fintech & accounting systems</span>
                </div>

                <div className="industry-card retail">
                    <FaShoppingBag />
                    <h3>Retail</h3>
                    <span>Online stores, POS & marketplaces</span>
                </div>

                <div className="industry-card health">
                    <FaHeartbeat />
                    <h3>Healthcare</h3>
                    <span>Clinics, patient systems & telemedicine</span>
                </div>
            </div>
        </div>
    );
}
