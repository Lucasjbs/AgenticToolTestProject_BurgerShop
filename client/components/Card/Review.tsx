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
                <h2>{review.name}</h2>
                <p>{review.evaluation}</p>
                <p>{rating} {review.stars}/5</p>
            </div>
        </>
    );
}

export default Review