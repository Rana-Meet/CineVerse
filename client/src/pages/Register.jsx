
import { Link } from "react-router-dom";

function Register() {
    function handleSubmit(e) {
        e.preventDefault();
        alert("Registration API will be connected in the authentication step.");
    }

    return (
        <main className="auth-page">
            <form className="auth-card" onSubmit={handleSubmit}>
                <span className="hero-label">JOIN MOVIEHUB</span>

                <h1>Create Account</h1>

                <p>Join the community of movie lovers.</p>

                <label>Full Name</label>
                <input
                    type="text"
                    placeholder="Your name"
                    required
                />

                <label>Email Address</label>
                <input
                    type="email"
                    placeholder="you@example.com"
                    required
                />

                <label>Password</label>
                <input
                    type="password"
                    placeholder="At least 8 characters"
                    minLength={8}
                    required
                />

                <button
                    type="submit"
                    className="primary-button full-button"
                >
                    Create Account
                </button>

                <p className="auth-switch">
                    Already registered? <Link to="/login">Login</Link>
                </p>
            </form>
        </main>
    );
}

export default Register;