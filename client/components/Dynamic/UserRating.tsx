
function UserRating() {
    return(
        <>
            <div className="user-rating">
                <h2 className="section-title">Rate Us!</h2>
                <div className="rating-stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star} className="star">★</span>
                    ))}
                </div>
            </div>
        </>
    );
}

export default UserRating