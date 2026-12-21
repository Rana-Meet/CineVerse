
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    getCurrentUser,
    isLoggedIn,
    logoutUser
} from "../services/authService";


function Navbar() {

    const navigate = useNavigate();

    const [showMenu, setShowMenu] = useState(false);

    // Search text
    const [searchText, setSearchText] = useState("");


    // Get login status
    const loggedIn = isLoggedIn();


    // Get logged-in user
    const user = getCurrentUser();


    // ========================================
    // USER NAME
    // ========================================

    const userName =
        user?.name ||
        user?.fullName ||
        user?.username ||
        "User";
    
    {loggedIn ? (
    // LOGGED-IN USER
    <div className="user-profile">

        <button
            type="button"
            className="user-avatar"
            onClick={() => setShowMenu(!showMenu)}
        >
            {userName.charAt(0).toUpperCase()}
        </button>

        {showMenu && (
            <div className="user-dropdown">

                <strong>{userName}</strong>

                <Link to="/watchlist">
                    My Watchlist
                </Link>

                <button onClick={handleLogout}>
                    Logout
                </button>

            </div>
        )}

    </div>
) : (
    // NOT LOGGED-IN USER
    <>
        <Link to="/login">
            Login
        </Link>

        <Link to="/register">
            Sign Up
        </Link>
    </>
)}  

    // ========================================
    // FIRST CHARACTER
    // ========================================

    const firstCharacter =
        userName.trim().charAt(0).toUpperCase() || "U";


    // ========================================
    // SEARCH
    // ========================================

    function handleSearch(e) {

        e.preventDefault();

        const query = searchText.trim();

        // Do nothing if search box is empty
        if (!query) {
            return;
        }

        // Go to Search page
        navigate(`/search?q=${encodeURIComponent(query)}`);

        // Clear search box
        setSearchText("");
    }


    // ========================================
    // LOGOUT
    // ========================================

    function handleLogout() {

        logoutUser();

        setShowMenu(false);

        navigate("/");

        window.location.reload();
    }


    return (
        <header className="navbar">

            <div className="navbar-container">

                {/* ========================================
                    LOGO
                ======================================== */}

                <Link
                    to="/"
                    className="navbar-logo"
                >
                    Cine<span>Verse</span>
                </Link>


                {/* ========================================
                    NAVIGATION
                ======================================== */}

                <nav className="navbar-links">

                    <Link to="/">
                        Home
                    </Link>

                    <Link to="/movies">
                        Movies
                    </Link>

                    <Link to="/watchlist">
                        Watchlist
                    </Link>
                    <Link to="/contact">Contact Us</Link>

                </nav>


                {/* ========================================
                    SEARCH
                ======================================== */}

                <form
                    className="navbar-search"
                    onSubmit={handleSearch}
                >

                    <input
                        type="text"
                        placeholder="Search movies..."
                        value={searchText}
                        onChange={(e) =>
                            setSearchText(e.target.value)
                        }
                    />

                    <button type="submit">
                        Search
                    </button>

                </form>


                {/* ========================================
                    USER AREA
                ======================================== */}

                <div className="navbar-user">

                    {loggedIn ? (

                        <div className="user-profile">

                            {/* ========================================
                                PROFILE AVATAR
                            ======================================== */}

                            <button
                                type="button"
                                className="user-avatar"
                                onClick={() =>
                                    setShowMenu(!showMenu)
                                }
                                title={userName}
                            >
                                {firstCharacter}
                            </button>


                            {/* ========================================
                                USER DROPDOWN
                            ======================================== */}

                            {showMenu && (

                                <div className="user-dropdown">

                                    <div className="user-dropdown-name">

                                        <div className="dropdown-avatar">
                                            {firstCharacter}
                                        </div>

                                        <div>

                                            <strong>
                                                {userName}
                                            </strong>

                                            <small>
                                                Logged in
                                            </small>

                                        </div>

                                    </div>


                                    <Link
                                        to="/watchlist"
                                        onClick={() =>
                                            setShowMenu(false)
                                        }
                                    >
                                        My Watchlist
                                    </Link>


                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                    >
                                        Logout
                                    </button>

                                </div>

                            )}

                        </div>

                    ) : (

                        /* ========================================
                           NOT LOGGED IN
                        ======================================== */

                        <>

                            <Link
                                to="/login"
                                className="login-link"
                            >
                                Login
                            </Link>

                            <Link
                                to="/register"
                                className="signup-button"
                            >
                                Sign Up
                            </Link>

                        </>

                    )}
                    

                </div>

            </div>

        </header>
    );
}
// {/* <script>
//     const loggedIn = isLoggedIn();
//     const user = getCurrentUser();

//     const userName =
//         user?.name ||
//         user?.fullName ||
//         user?.username ||
//         "User";
// </script> */}

export default Navbar;

