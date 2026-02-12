import "./services.css";

export default function Services() {
    return (
        <div className="services-page">
            <div className="services-hero">
                <h1>Digital Power</h1>
                <p>Engineering elite digital infrastructure for Africa’s future.</p>
            </div>

            <div className="services-grid">
                <div className="service-card glow-red">
                    <h3>Web Platforms</h3>
                    <span>High-performance web systems</span>
                </div>

                <div className="service-card glow-purple">
                    <h3>School Systems</h3>
                    <span>Smart education infrastructure</span>
                </div>

                <div className="service-card glow-blue">
                    <h3>AI Automation</h3>
                    <span>Machines that replace inefficiency</span>
                </div>

                <div className="service-card glow-pink">
                    <h3>Business Software</h3>
                    <span>Enterprise-grade tools</span>
                </div>
            </div>
        </div>
    );
}
