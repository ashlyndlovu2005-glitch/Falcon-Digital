import "../styles/ai.css";

export default function AISystems() {
    return (
        <section className="ai-section">
            <h2>AI-Powered Systems</h2>
            <p className="ai-sub">
                Falcon Digital builds intelligent platforms that automate work,
                analyze data, and help schools and businesses make smarter decisions.
            </p>

            <div className="ai-grid">
                <div className="ai-card">
                    <h3>AI Tutors</h3>
                    <p>Smart learning assistants for schools and private students.</p>
                </div>

                <div className="ai-card">
                    <h3>Business Automation</h3>
                    <p>AI systems that handle customer support, bookings, and sales.</p>
                </div>

                <div className="ai-card">
                    <h3>Data Intelligence</h3>
                    <p>Dashboards that analyze student or business performance.</p>
                </div>

                <div className="ai-card">
                    <h3>Custom AI</h3>
                    <p>We build AI models specifically for your organization.</p>
                </div>
            </div>
        </section>
    );
}
