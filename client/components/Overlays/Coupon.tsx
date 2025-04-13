import SocialMedia from "../Card/SocialMedia";

function Coupon(coupon : {  message : string,
                            discount : number,
                            code : string })
{

    return (
        <>
            
                <div className="coupon-popup">
                    <h3>{coupon.message}</h3>
                    <div className="coupon-image">
                        <h2>{coupon.discount}%</h2>
                        <p>{coupon.code}</p>
                    </div>

                    <SocialMedia />
                </div>
        </>
    );
}

export default Coupon