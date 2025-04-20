function ShoppingCart(coupon : {  message : string,
    discount : number,
    code : string })
{

    return (
        <>
            <div className="shopping-cart">
                <form>
                    <input id="signInEmail" type="email" placeholder="JDoe123@domain.com"/>
                    <input id="signInPassword" type="password"/>
                    <input id="submitSignIn" type="submit" value="sign in"/>
                </form>

                <h2>Cart</h2>
                <hr/>
                <h3>Item</h3>
                <h3>Cost</h3>

                <hr/>
                <h3>Sub-Total</h3>

                <link href="/checkout">Checkout</link>
            </div>
        </>
    );
}

export default ShoppingCart