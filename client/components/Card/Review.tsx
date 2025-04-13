function Review(review: {name : string,
                        evaluation : string,
                        stars : number}) {

    let rating = "";
    for (let i = 0;  i < review.stars; i++) {
        rating += "★"
    }
    
    return(
        <>
            <div className="review">
                <h3>{review.name}</h3>
                <p>{review.evaluation}</p>
                <p className="about-stars">{rating} {review.stars}/5</p>
            </div>
        </>
    );
}

export default Review