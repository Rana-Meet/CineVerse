import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";


function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");


    async function handleSubmit(e) {

        e.preventDefault();

        try {

            setLoading(true);
            setError("");

            const data = await loginUser({
                email,
                password
            });


            // ========================================
            // LOGIN SUCCESS
            // ========================================

            const userName =
                data.user?.name ||
                data.user?.fullName ||
                email.split("@")[0];


            alert(
                `You are logged in, ${userName}!`
            );


            // Go to Home
            navigate("/");


            // Refresh Navbar so user avatar appears
            window.location.reload();

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Invalid email or password."
            );

        } finally {

            setLoading(false);

        }
    }


    return (

        <main className="auth-page">

            <form
                className="auth-card"
                onSubmit={handleSubmit}
            >

                <span className="hero-label">
                    WELCOME BACK
                </span>


                <h1>
                    Login
                </h1>


                <p>
                    Sign in to continue your movie journey.
                </p>


                {error && (
                    <div className="error-box">
                        {error}
                    </div>
                )}


                <label>
                    Email Address
                </label>

                <input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) =>
                        setEmail(e.target.value)
                    }
                    required
                />


                <label>
                    Password
                </label>

                <input
                    type="password"
                    placeholder="Your password"
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                    required
                />


                <button
                    type="submit"
                    className="primary-button full-button"
                    disabled={loading}
                >
                    {loading
                        ? "Logging in..."
                        : "Login"}
                </button>


                <p className="auth-switch">

                    Don't have an account?{" "}

                    <Link to="/register">
                        Sign up
                    </Link>

                </p>

            </form>

        </main>
    );
}


export default Login;