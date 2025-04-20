import { Rating } from "@mui/material";

function UserRating() {
    return(
        <>
            
            <section className="rate-us-section">
                <h2 className="section-title">Rate Us!</h2>
                <div className="rating-stars">
{/*                     {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star} className="star">★</span>
                    ))} */}
                    <Rating name="half-rating" defaultValue={5} precision={0.5} size="large"/>

                </div>
            </section>
        </>
    );
}

export default UserRating