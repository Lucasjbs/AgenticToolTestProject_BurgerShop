
function CompanyInfo(information : {hoursMF : string, 
                                    hoursSat : string, 
                                    hoursSun : string,
                                    phone : string,
                                    address : string}) { 
    return(
        <>
            <div className="company-info">

                <div className="hours">
                    <h2>Hours</h2>
                    <div className="hours-MF">
                        <p>Mon-Fri</p>
                        <p>{information.hoursMF}</p>    
                    </div>
                    <div className="hours-Sat">
                        <p>Mon-Fri</p>
                        <p>{information.hoursMF}</p>    
                    </div>     
                    <div className="hours-Sun">
                        <p>Mon-Fri</p>
                        <p>{information.hoursMF}</p>    
                    </div>
                </div>

                <div className="phone">
                    <h2>Phone</h2>
                    <p>{information.phone}</p>
                </div>

                <div className="adddress">
                    <h2>Address</h2>
                    <p>{information.address}</p>
                </div>
            </div>
        </>
    );

}

export default CompanyInfo