import { Link } from "react-router-dom";
import "../styles/sidebar.css";

export default function Sidebar({ open, setOpen }) {
    return (
        <div className={`sidebar ${open ? "open" : ""}`}>
            <div className="brand">
                <div className="falcon">🦅</div>
                <h2>Falcon</h2>
                <span>Digital</span>
            </div>

            <nav>
                <Link to="/" onClick={() => setOpen(false)}>Home</Link>
                <Link to="/services" onClick={() => setOpen(false)}>Services</Link>
                <Link to="/ai" onClick={() => setOpen(false)}>AI Systems</Link>
                <Link to="/pricing" onClick={() => setOpen(false)}>Pricing</Link>
                <Link to="/industries" onClick={() => setOpen(false)}>Industries</Link>
                <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
            </nav>

            <button className="close-btn" onClick={() => setOpen(false)}>
                ✕
            </button>
        </div>
    );
}
