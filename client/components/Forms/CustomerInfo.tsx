"use client"

import React, { ChangeEvent, useState } from 'react';

function CustomerInfo() {

    return(
            <div className="cusotmer-info">   
                    <div className="contact-field">
                        <label htmlFor="name">Name<sup>*</sup></label>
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
            </div>
    );
}

export default CustomerInfo