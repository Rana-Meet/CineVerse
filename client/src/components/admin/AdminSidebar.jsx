import { NavLink, useNavigate } from "react-router-dom";

function AdminSidebar() {
    const navigate = useNavigate();

    function logout() {
        localStorage.removeItem("adminToken");
        localStorage.removeItem("admin");

        navigate("/admin/login");
    }

    return (
        <aside className="admin-sidebar">

            <div className="admin-logo">
                Cine<span>Verse</span>
                <small>ADMIN PANEL</small>
            </div>


            <nav className="admin-navigation">

                <NavLink
                    to="/admin"
                    end
                    className={({ isActive }) =>
                        isActive ? "admin-nav-link active" : "admin-nav-link"
                    }
                >
                    <span>📊</span>
                    Dashboard
                </NavLink>


                <NavLink
                    to="/admin/movies"
                    className={({ isActive }) =>
                        isActive ? "admin-nav-link active" : "admin-nav-link"
                    }
                >
                    <span>🎬</span>
                    Movies
                </NavLink>


                <NavLink
                    to="/admin/movies/add"
                    className={({ isActive }) =>
                        isActive ? "admin-nav-link active" : "admin-nav-link"
                    }
                >
                    <span>➕</span>
                    Add Movie
                </NavLink>

            </nav>


            <div className="admin-sidebar-bottom">

                <button
                    type="button"
                    className="admin-logout-button"
                    onClick={logout}
                >
                    <span>🚪</span>
                    Logout
                </button>

            </div>

        </aside>
    );
}

export default AdminSidebar;