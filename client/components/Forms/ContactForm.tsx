
function ContactForm() {
    return(
        <>
            <div className="contact-form">
                <form id="contactus" method="post" action="contactform.php">
                    <div className="contact-field">
                        <label htmlFor="name">Name<sup>*</sup></label>
                        <input name="custName" id="name" placeholder="first name" type="text" required/>
                    </div>

                    <div className="contact-field">
                        <label htmlFor="mail">E-mail<sup>*</sup></label>
                        <input name="custEmail" id="mail" type="email" required />
                    </div>

                    <div className="contact-field">
                        <label htmlFor="phone">Phone number</label>
                        <input name="custPhone" id="phone" placeholder="(nnn) nnn-nnnn" type="tel" pattern="^\d{10}$|^(\(\d{3}\)\s*)?\d{3}[\s-]?\d{4}$"/>
                    </div>

                    <div className="contact-field">
							<label>Preferred Contact Method<sup>*</sup></label>
							<fieldset className="cmethod">
								<input name="prefContact" id="cEmail" value="email" type="radio" checked/>
								<label htmlFor="cEmail">E-mail</label>
								
								<input name="prefContact" id="cPhone" value="phone" type="radio" />
								<label htmlFor="cPhone">Phone</label>
							</fieldset>
					</div>

                    <div className="contact-field">
                        <label htmlFor="reason">Reason for Contact<sup>*</sup></label>
					    <input name="custReason" id="reason" placeholder="ex: Are you hiring?" type="text" required/>
                    </div>

                    <div className="contact-field">
                        <fieldset id="message">
                            <legend>Message<sup>*</sup></legend>
                            <div className="messageField">
                                <textarea name="message" id="messageBox" required></textarea>
                            </div>
                        </fieldset>
                    </div>
                    <div className="contact-field">
                        <input id="submitMessage" type="submit" value="Send" />
                    </div>


                </form>
            </div>
        </>
    );
}

export default ContactForm