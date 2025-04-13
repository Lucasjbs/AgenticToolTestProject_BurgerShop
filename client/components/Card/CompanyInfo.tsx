
function CompanyInfo(information : {hoursMF : string, 
                                    hoursSat : string, 
                                    hoursSun : string,
                                    phone : string,
                                    address : string,
                                    city : string,
                                    state : string,
                                    zip : number}) { 
    return(
        <>
            <div className="company-info">

                <div className="hours">
                    <h2>Hours</h2>
                    <div className="hours-MF">
                        <p className="days">Mon-Fri</p>
                        <p>{information.hoursMF}</p>    
                    </div>
                    <div className="hours-Sat">
                        <p className="days">Sat</p>
                        <p>{information.hoursMF}</p>    
                    </div>     
                    <div className="hours-Sun">
                        <p className="days">Sun</p>
                        <p>{information.hoursMF}</p>    
                    </div>
                </div>

                <div className="phone">
                    <h2>Phone</h2>
                    <p>{information.phone}</p>
                </div>

                <div className="address">
                    <h2>Address</h2>
                    <p>{information.address}</p>
                    <p>{information.city}, {information.state} {information.zip}</p>
                </div>
            </div>
        </>
    );

}

export default CompanyInfo