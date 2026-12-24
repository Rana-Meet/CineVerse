import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import AdminProtectedRoute from "./components/admin/AdminProtectedRoute";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import MovieDetails from "./pages/MovieDetails";
import SearchResults from "./pages/SearchResults";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import Watchlist from "./pages/Watchlist";
import "./index.css";
import "./App.css";

import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminMovies from "./pages/admin/AdminMovies";
import AddMovie from "./pages/admin/AddMovie";
import EditMovie from "./pages/admin/EditMovie";

// Reset scroll position whenever the page changes
function ScrollToTop() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "instant"
        });
    }, [pathname]);

    return null;
}

function App() {
    return (
        <div className="app">

            <ScrollToTop />

            <Routes>

                {/* NORMAL WEBSITE */}

                <Route
                    path="/"
                    element={
                        <>
                            <Navbar />
                            <Home />
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/movies"
                    element={
                        <>
                            <Navbar />
                            <Movies />
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/movie/:id"
                    element={
                        <>
                            <Navbar />
                            <MovieDetails />
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/search"
                    element={
                        <>
                            <Navbar />
                            <SearchResults />
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/login"
                    element={
                        <>
                            <Navbar />
                            <Login />
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/register"
                    element={
                        <>
                            <Navbar />
                            <Register />
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/watchlist"
                    element={
                        <>
                            <Navbar />
                            <Watchlist />
                            <Footer />
                        </>
                    }
                />

                {/* ADMIN LOGIN */}

                <Route
                    path="/admin/login"
                    element={<AdminLogin />}
                />

                {/* ADMIN DASHBOARD */}

                <Route
                    path="/admin"
                    element={
                        <AdminProtectedRoute>
                            <AdminDashboard />
                        </AdminProtectedRoute>
                    }
                />

                {/* ADMIN MOVIES */}

                <Route
                    path="/admin/movies"
                    element={
                        <AdminProtectedRoute>
                            <AdminMovies />
                        </AdminProtectedRoute>
                    }
                />

                {/* ADD MOVIE */}

                <Route
                    path="/admin/movies/add"
                    element={
                        <AdminProtectedRoute>
                            <AddMovie />
                        </AdminProtectedRoute>
                    }
                />

                {/* EDIT MOVIE */}

                <Route
                    path="/admin/movies/edit/:id"
                    element={
                        <AdminProtectedRoute>
                            <EditMovie />
                        </AdminProtectedRoute>
                    }
                />

                {/* NOT FOUND */}

                <Route
                    path="*"
                    element={
                        <>
                            <Navbar />
                            <NotFound />
                            <Footer />
                        </>
                    }
                />
                 <Route path="/contact" element={<Contact />} />

            </Routes>
           
        </div>
    );
}

export default App;