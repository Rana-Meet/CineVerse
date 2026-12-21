
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { adminLogin } from "../../services/adminService";

function AdminLogin() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");


    async function handleSubmit(event) {
    event.preventDefault();

    try {
        setLoading(true);
        setError("");

        await adminLogin({
            email,
            password
        });

        navigate("/admin");

    } catch (err) {

        setError(
            err.response?.data?.message ||
            "Unable to login as admin."
        );

    } finally {
        setLoading(false);
    }
}


    return (
        <main className="admin-login-page">

            <div className="admin-login-card">

                {/* LOGO */}

                <div className="admin-login-logo">
                    Cine<span>Verse</span>
                </div>


                {/* LABEL */}

                <span className="admin-login-label">
                    ADMIN PANEL
                </span>


                {/* TITLE */}

                <h1>
                    Welcome Back
                </h1>


                <p>
                    Login to manage your CineVerse movies.
                </p>


                {/* ERROR */}

                {error && (
                    <div className="admin-error">
                        {error}
                    </div>
                )}


                {/* LOGIN FORM */}

                <form onSubmit={handleSubmit}>

                    {/* EMAIL */}

                    <label>
                        Admin Email
                    </label>

                    <input
                        type="email"
                        placeholder="admin@cineverse.com"
                        value={email}
                        onChange={(event) =>
                            setEmail(event.target.value)
                        }
                        required
                    />


                    {/* PASSWORD */}

                    <label>
                        Password
                    </label>

                    <input
                        type="password"
                        placeholder="Enter admin password"
                        value={password}
                        onChange={(event) =>
                            setPassword(event.target.value)
                        }
                        required
                    />


                    {/* LOGIN BUTTON */}

                    <button
                        type="submit"
                        className="admin-login-button"
                        disabled={loading}
                    >

                        {loading
                            ? "Logging in..."
                            : "Login to Admin Panel"}

                    </button>

                </form>


                {/* BACK BUTTON */}

                <button
                    type="button"
                    className="admin-back-button"
                    onClick={() => navigate("/")}
                >
                    ← Back to CineVerse
                </button>

            </div>

        </main>
    );
}


export default AdminLogin;
