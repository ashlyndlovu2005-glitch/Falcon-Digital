import { FaRocket, FaBuilding, FaCrown } from "react-icons/fa";
import "./pricing.css";

export default function Pricing() {
    return (
        <div className="pricing-page">
            <h1>Investment Plans</h1>
            <p className="pricing-sub">
                Choose a plan built for your scale and ambition.
            </p>

            <div className="pricing-grid">
                <div className="price-card starter">
                    <FaRocket className="price-icon" />
                    <h2>Starter</h2>
                    <span>$27,89 / month</span>
                    <p>Perfect for small schools and startups.</p>
                </div>

                <div className="price-card business">
                    <FaBuilding className="price-icon" />
                    <h2>Business</h2>
                    <span>$80 / month</span>
                    <p>For growing institutions that need power.</p>
                </div>

                <div className="price-card enterprise">
                    <FaCrown className="price-icon" />
                    <h2>Enterprise</h2>
                    <span>Custom</span>
                    <p>For governments, universities, and large enterprises.</p>
                </div>
            </div>
        </div>
    );
}
