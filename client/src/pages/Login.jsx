
import { Link } from "react-router-dom";

function Login() {
    function handleSubmit(e) {
        e.preventDefault();
        alert("Login API will be connected in the authentication step.");
    }

    return (
        <main className="auth-page">
            <form className="auth-card" onSubmit={handleSubmit}>
                <span className="hero-label">WELCOME BACK</span>

                <h1>Login</h1>

                <p>Sign in to continue your movie journey.</p>

                <label>Email Address</label>
                <input
                    type="email"
                    placeholder="you@example.com"
                    required
                />

                <label>Password</label>
                <input
                    type="password"
                    placeholder="Enter password"
                    required
                />

                <button type="submit" className="primary-button full-button">
                    Login
                </button>

                <p className="auth-switch">
                    Don't have an account? <Link to="/register">Sign up</Link>
                </p>
            </form>
        </main>
    );
}

export default Login;