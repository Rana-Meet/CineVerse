import {
    useEffect,
    useState
} from "react";

import {
    Link,
    useNavigate,
    useParams
} from "react-router-dom";

import Rating from "../components/Rating";

import {
    getMyRating,
    addRating,
    updateRating
} from "../services/ratingService";

import {
    getMovieDetails
} from "../services/movieService";

import {
    getCurrentUser,
    isLoggedIn
} from "../services/authService";


function MovieDetails() {

    const {
        id
    } = useParams();

    const navigate =
        useNavigate();


    // =====================================================
    // MOVIE STATE
    // =====================================================

    const [movie, setMovie] =
        useState(null);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");


    // =====================================================
    // WATCHLIST STATE
    // =====================================================

    const [inWatchlist, setInWatchlist] =
        useState(false);


    // =====================================================
    // RATING STATE
    // =====================================================

    const [userRating, setUserRating] =
        useState(0);

    const [hasRated, setHasRated] =
        useState(false);

    const [ratingLoading, setRatingLoading] =
        useState(false);

    const [ratingMessage, setRatingMessage] =
        useState("");


    // =====================================================
    // CURRENT USER
    // =====================================================

    const user =
        getCurrentUser();


    // =====================================================
    // WATCHLIST KEY
    // =====================================================

    function getWatchlistKey() {

        if (!user) {
            return null;
        }


        const userId =
            user._id ||
            user.id ||
            user.email ||
            user.username ||
            user.name;


        if (!userId) {
            return null;
        }


        return `moviehub_watchlist_${userId}`;

    }


    // =====================================================
    // LOAD MOVIE
    // =====================================================

    useEffect(() => {

        let cancelled = false;


        async function loadDetails() {

            try {

                setLoading(true);

                setError("");


                if (
                    !id ||
                    id === "undefined" ||
                    id === "null"
                ) {

                    throw new Error(
                        "Invalid movie ID."
                    );

                }


                const data =
                    await getMovieDetails(id);


                const movieData =
                    data.movie || data;
                console.log("Movie details API response:", data);
                console.log("Movie object:", movieData);


                if (
                    !movieData ||
                    !movieData._id
                ) {

                    throw new Error(
                        "Movie not found."
                    );

                }


                if (!cancelled) {

                    setMovie(
                        movieData
                    );

                }

            } catch (err) {

                if (!cancelled) {

                    console.error(
                        "Movie details error:",
                        err
                    );


                    setError(

                        err.response
                            ?.data
                            ?.message ||

                        err.message ||

                        "Unable to load movie details."

                    );

                }

            } finally {

                if (!cancelled) {

                    setLoading(false);

                }

            }

        }


        loadDetails();


        return () => {

            cancelled = true;

        };

    }, [id]);


    // =====================================================
    // LOAD USER'S RATING
    // =====================================================

    useEffect(() => {

        if (!movie?._id) {
            return;
        }


        if (!isLoggedIn()) {

            setHasRated(false);

            setUserRating(0);

            return;

        }


        let cancelled = false;


        async function loadMyRating() {

            try {

                setRatingLoading(true);

                setRatingMessage("");


                const data =
                    await getMyRating(
                        movie._id
                    );


                if (cancelled) {
                    return;
                }


                const existingRating =
                    data.rating ??
                    data.userRating ??
                    data.data?.rating;


                if (
                    existingRating !==
                        undefined &&
                    existingRating !==
                        null &&
                    Number(existingRating) > 0
                ) {

                    setUserRating(
                        Number(
                            existingRating
                        )
                    );

                    setHasRated(true);

                } else {

                    setUserRating(0);

                    setHasRated(false);

                }

            } catch (error) {

                if (cancelled) {
                    return;
                }


                // 404 simply means:
                // user has not rated this movie yet.

                if (
                    error.response?.status ===
                    404
                ) {

                    setUserRating(0);

                    setHasRated(false);

                } else {

                    console.error(
                        "Get my rating error:",
                        error
                    );

                    setRatingMessage(
                        error.response
                            ?.data
                            ?.message ||
                        ""
                    );

                }

            } finally {

                if (!cancelled) {

                    setRatingLoading(false);

                }

            }

        }


        loadMyRating();


        return () => {

            cancelled = true;

        };

    }, [movie?._id]);


    // =====================================================
    // CHECK WATCHLIST
    // =====================================================

    useEffect(() => {

        if (!movie || !user) {

            setInWatchlist(false);

            return;

        }


        const key =
            getWatchlistKey();


        if (!key) {
            return;
        }


        try {

            const savedWatchlist =
                JSON.parse(
                    localStorage.getItem(
                        key
                    ) || "[]"
                );


            const exists =
                savedWatchlist.some(
                    (item) =>
                        String(
                            item._id
                        ) ===
                        String(
                            movie._id
                        )
                );


            setInWatchlist(
                exists
            );

        } catch (error) {

            console.error(
                "Watchlist error:",
                error
            );

        }

    }, [movie]);


    // =====================================================
    // ADD / REMOVE WATCHLIST
    // =====================================================

    function handleWatchlist() {

        if (!isLoggedIn()) {

            alert(
                "Please login to add movies to your watchlist."
            );

            navigate("/login");

            return;

        }


        const currentUser =
            getCurrentUser();


        if (!currentUser) {

            alert(
                "Please login again."
            );

            navigate("/login");

            return;

        }


        const userId =
            currentUser._id ||
            currentUser.id ||
            currentUser.email ||
            currentUser.username ||
            currentUser.name;


        if (!userId) {

            alert(
                "Unable to identify your account."
            );

            return;

        }


        const key =
            `moviehub_watchlist_${userId}`;


        let watchlist = [];


        try {

            watchlist =
                JSON.parse(
                    localStorage.getItem(
                        key
                    ) || "[]"
                );

        } catch {

            watchlist = [];

        }


        // =================================================
        // REMOVE
        // =================================================

        const exists =
            watchlist.some(
                (item) =>
                    String(
                        item._id
                    ) ===
                    String(
                        movie._id
                    )
            );


        if (exists) {

            watchlist =
                watchlist.filter(
                    (item) =>
                        String(
                            item._id
                        ) !==
                        String(
                            movie._id
                        )
                );


            localStorage.setItem(
                key,
                JSON.stringify(
                    watchlist
                )
            );


            setInWatchlist(
                false
            );


            return;

        }


        // =================================================
        // ADD
        // =================================================

        const movieToSave = {

            _id: movie._id,

            title: movie.title,

            year: movie.year,

            rating: movie.rating,

            poster: movie.poster,

            genre:
                movie.genre ||
                movie.genres ||
                [],

            runtime:
                movie.runtime,

            overview:
                movie.overview,

            director:
                movie.director

        };


        watchlist.push(
            movieToSave
        );


        localStorage.setItem(
            key,
            JSON.stringify(
                watchlist
            )
        );


        setInWatchlist(
            true
        );

    }


    // =====================================================
    // SUBMIT NEW RATING
    // =====================================================

    async function handleAddRating() {

        if (!isLoggedIn()) {

            navigate("/login");

            return;

        }


        if (
            !userRating ||
            userRating < 1 ||
            userRating > 10
        ) {

            setRatingMessage(
                "Please select a rating from 1 to 10."
            );

            return;

        }


        try {

            setRatingLoading(
                true
            );

            setRatingMessage(
                ""
            );


            const data =
                await addRating(
                    movie._id,
                    userRating
                );


            setHasRated(
                true
            );


            setRatingMessage(
                data.message ||
                "Rating submitted successfully."
            );


        } catch (error) {

            console.error(
                "Add rating error:",
                error
            );


            if (
                error.response?.status ===
                409
            ) {

                setHasRated(
                    true
                );


                setRatingMessage(
                    "You have already rated this movie. You can update your rating."
                );

            } else {

                setRatingMessage(

                    error.response
                        ?.data
                        ?.message ||

                    "Unable to submit rating."

                );

            }

        } finally {

            setRatingLoading(
                false
            );

        }

    }


    // =====================================================
    // UPDATE EXISTING RATING
    // =====================================================

    async function handleUpdateRating() {

        if (!isLoggedIn()) {

            navigate("/login");

            return;

        }


        if (
            !userRating ||
            userRating < 1 ||
            userRating > 10
        ) {

            setRatingMessage(
                "Please select a rating from 1 to 10."
            );

            return;

        }


        try {

            setRatingLoading(
                true
            );

            setRatingMessage(
                ""
            );


            const data =
                await updateRating(
                    movie._id,
                    userRating
                );


            setHasRated(
                true
            );


            setRatingMessage(
                data.message ||
                "Rating updated successfully."
            );


        } catch (error) {

            console.error(
                "Update rating error:",
                error
            );


            setRatingMessage(

                error.response
                    ?.data
                    ?.message ||

                "Unable to update rating."

            );

        } finally {

            setRatingLoading(
                false
            );

        }

    }


    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {

        return (

            <main className="page-container inner-page">

                <p className="state-message">
                    Loading movie details...
                </p>

            </main>

        );

    }


    // =====================================================
    // ERROR
    // =====================================================

    if (error || !movie) {

        return (

            <main className="page-container inner-page empty-state">

                <h1>
                    Unable to load movie
                </h1>

                <p>
                    {error ||
                        "Movie not found."}
                </p>


                <Link
                    to="/movies"
                    className="primary-button"
                >
                    Browse Movies
                </Link>

            </main>

        );

    }


    // =====================================================
    // MOVIE DATA
    // =====================================================

    const poster =
        movie.poster ||
        "https://placehold.co/400x600/20212a/f5c518?text=No+Poster";


    const cast =
        Array.isArray(movie.cast)
            ? movie.cast
            : [];


    const genres =
        Array.isArray(movie.genres)
            ? movie.genres
            : Array.isArray(movie.genre)
                ? movie.genre
                : [];


    // =====================================================
    // PAGE
    // =====================================================

    return (

        <main className="page-container inner-page">

            <div className="details-layout">

                {/* ==========================================
                    POSTER
                ========================================== */}

                <img
                    src={poster}
                    alt={`${movie.title} poster`}
                    className="details-poster"
                />


                {/* ==========================================
                    DETAILS
                ========================================== */}

                <div className="details-content">

                    <span className="hero-label">
                        MOVIE DETAILS
                    </span>


                    <h1>
                        {movie.title}
                    </h1>


                    {/* META */}

                    <div className="details-meta">

                        <span>
                            {movie.year ||
                                "Year unknown"}
                        </span>


                        {movie.runtime > 0 && (

                            <span>
                                {movie.runtime} min
                            </span>

                        )}


                        {genres.map(
                            (genre, index) => (

                                <span
                                    key={index}
                                >
                                    {
                                        typeof genre ===
                                        "string"
                                            ? genre
                                            : genre.name
                                    }
                                </span>

                            )
                        )}

                    </div>


                    {/* MOVIE RATING */}

                    <div className="large-rating">

                        <span>
                            ★
                        </span>{" "}

                        {Number(
                            movie.rating || 0
                        ).toFixed(1)}

                        <small>
                            {" "} / 10
                        </small>

                    </div>


                    {/* OVERVIEW */}

                    <h3>
                        Overview
                    </h3>


                    <p className="overview">

                        {movie.overview ||
                            "No overview is available."}

                    </p>


                    {/* DIRECTOR */}

                    {movie.director && (

                        <p className="director">

                            <strong>
                                Director:
                            </strong>{" "}

                            {typeof movie.director ===
                            "string"
                                ? movie.director
                                : movie.director.name}

                        </p>

                    )}


                    {/* BUTTONS */}

                    <div className="hero-buttons">

                        <button
                            type="button"
                            className="primary-button"
                            onClick={
                                handleWatchlist
                            }
                        >

                            {inWatchlist
                                ? "✓ Remove from Watchlist"
                                : "+ Add to Watchlist"}

                        </button>


                        <button
                            type="button"
                            className="secondary-button"
                            onClick={() => {

                                if (
                                    !isLoggedIn()
                                ) {

                                    navigate(
                                        "/login"
                                    );

                                    return;

                                }


                                document
                                    .getElementById(
                                        "rating-section"
                                    )
                                    ?.scrollIntoView({
                                        behavior:
                                            "smooth"
                                    });

                            }}
                        >

                            ⭐ Rate This Movie

                        </button>

                    </div>


                    {/* TRAILER */}

                    {movie.trailer && (

                        <a
                            className="details-link trailer-link"
                            href={
                                typeof movie.trailer ===
                                "string"
                                    ? movie.trailer
                                    : movie.trailer.url ||
                                      (
                                          movie.trailer.key
                                              ? `https://www.youtube.com/watch?v=${movie.trailer.key}`
                                              : "#"
                                      )
                            }
                            target="_blank"
                            rel="noreferrer"
                        >

                            ▶ Watch Trailer

                        </a>

                    )}

                </div>

            </div>


            {/* =================================================
                CAST
            ================================================= */}

            <section className="cast-section">

                <h2>
                    Top Cast
                </h2>


                {cast.length > 0 ? (

                    <div className="cast-grid">

                        {cast.map(
                            (person, index) => {

                                const name =
                                    typeof person ===
                                    "string"
                                        ? person
                                        : person.name ||
                                          "Unknown";


                                const character =
                                    typeof person ===
                                    "string"
                                        ? ""
                                        : person.character ||
                                          "";


                                const profile =
                                    typeof person ===
                                    "string"
                                        ? ""
                                        : person.profile ||
                                          "";


                                return (

                                    <article
                                        className="cast-card"
                                        key={
                                            person._id ||
                                            person.id ||
                                            index
                                        }
                                    >

                                        {profile && (

                                            <img
                                                src={
                                                    profile
                                                }
                                                alt={
                                                    name
                                                }
                                            />

                                        )}


                                        <div>

                                            <strong>
                                                {name}
                                            </strong>


                                            {character && (

                                                <p>
                                                    {
                                                        character
                                                    }
                                                </p>

                                            )}

                                        </div>

                                    </article>

                                );

                            }
                        )}

                    </div>

                ) : (

                    <p className="state-message">
                        Cast information unavailable.
                    </p>

                )}

            </section>


            {/* =================================================
                RATINGS & REVIEWS
            ================================================= */}

            <section
                id="rating-section"
                className="review-placeholder"
            >

                <h2>
                    Ratings & Reviews
                </h2>


                {/* ==========================================
                    NOT LOGGED IN
                ========================================== */}

                {!isLoggedIn() ? (

                    <>

                        <p>
                            Login to rate this movie.
                        </p>


                        <button
                            type="button"
                            className="primary-button"
                            onClick={() =>
                                navigate(
                                    "/login"
                                )
                            }
                        >

                            Sign In to Rate

                        </button>

                    </>

                ) : (

                    <>

                        {/* ======================================
                            ALREADY RATED
                        ====================================== */}

                        {hasRated ? (

                            <>

                                <p>
                                    Your rating:
                                </p>


                                <h3>
                                    ⭐ {userRating}/10
                                </h3>


                                <p>
                                    You have already
                                    rated this movie.
                                </p>


                                <Rating
                                    value={
                                        userRating
                                    }
                                    onChange={
                                        setUserRating
                                    }
                                />


                                <button
                                    type="button"
                                    className="primary-button"
                                    disabled={
                                        ratingLoading ||
                                        userRating < 1
                                    }
                                    onClick={
                                        handleUpdateRating
                                    }
                                >

                                    {ratingLoading
                                        ? "Updating..."
                                        : "Update Rating"}

                                </button>

                            </>

                        ) : (

                            /* ==================================
                               FIRST RATING
                            ================================== */

                            <>

                                <p>
                                    How would you rate
                                    this movie?
                                </p>


                                <Rating
                                    value={
                                        userRating
                                    }
                                    onChange={
                                        setUserRating
                                    }
                                />


                                {userRating > 0 && (

                                    <button
                                        type="button"
                                        className="primary-button"
                                        disabled={
                                            ratingLoading
                                        }
                                        onClick={
                                            handleAddRating
                                        }
                                    >

                                        {ratingLoading
                                            ? "Submitting..."
                                            : "Submit Rating"}

                                    </button>

                                )}

                            </>

                        )}


                        {/* MESSAGE */}

                        {ratingMessage && (

                            <p className="rating-message">

                                {ratingMessage}

                            </p>

                        )}

                    </>

                )}

            </section>

        </main>

    );

}


export default MovieDetails;