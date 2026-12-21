import { useState } from "react";

function Rating({
    value,
    onChange
}) {

    const stars = Array.from(
        { length: 10 },
        (_, index) => index + 1
    );


    return (

        <div className="rating-component">

            {stars.map((star) => (

                <button
                    key={star}
                    type="button"
                    className={
                        star <= value
                            ? "rating-star active"
                            : "rating-star"
                    }
                    onClick={() =>
                        onChange(star)
                    }
                    aria-label={
                        `Rate ${star} out of 10`
                    }
                >
                    ★
                </button>

            ))}

            <div className="rating-number">

                {value > 0
                    ? `${value}/10`
                    : "Select a rating"}

            </div>

        </div>

    );

}


export default Rating;