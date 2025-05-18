"use client"

import React, { ChangeEvent, useState } from 'react';

function ContactForm() {

    const [contactMethod, setContactMethod] = useState('email');

    const handleContactChange = (event: ChangeEvent<HTMLInputElement>) => {
        setContactMethod(event.target.value);
      };


    return(
        <>
            <div className="contact-form">
                <form id="contactus" method="post" action="contactform.php">
                    <div className="contact-field">
                        <label htmlFor="name">Full Name<sup>*</sup></label>
                        <input name="custName" id="name" placeholder="John Doe" type="text" required
                                pattern="^[A-Za-z]+(?:\s[A-Za-z]+)+$"/>
                    </div>

                    <div className="contact-field">
                        <label htmlFor="mail">E-mail<sup>*</sup></label>
                        <input name="custEmail" id="mail" placeholder="JDoe123@domain.com" type="email" required />
                    </div>

                    <div className="contact-field">
                        <label htmlFor="phone">Phone number<sup>*</sup></label>
                        <input name="custPhone" id="phone" placeholder="(nnn) nnn-nnnn" type="tel" pattern="^\d{10}$|^(\(\d{3}\)\s*)?\d{3}[\s-]?\d{4}$" required />
                    </div>

                    <div className="contact-field">
							<label>Preferred Contact Method</label>
							<fieldset className="contact-method">
								<input name="prefContact" id="cEmail" value="email" type="radio" checked={contactMethod === "email"} onChange={handleContactChange} />
								<label htmlFor="cEmail">E-mail</label>
								
								<input name="prefContact" id="cPhone" value="phone" type="radio" checked={contactMethod === "phone"} onChange={handleContactChange}/>
								<label htmlFor="cPhone">Phone</label>
							</fieldset>
					</div>

                    <div className="contact-field">
                        <label htmlFor="reason">Reason for Contact<sup>*</sup></label>
					    <input name="custReason" id="reason" placeholder="ex: Are you hiring?" type="text" required/>
                    </div>

                    <div className="message-field">
                        <fieldset id="message">
                            <legend>Message<sup>*</sup></legend>
                            
                                <textarea name="message" id="messageBox" required></textarea>
                            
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