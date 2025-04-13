
function Mission(mission : {headline : string, 
                            statement : string}) {

    return(
        <>
            <div className="mission-statement">
                <h2>{mission.headline}</h2>
                <p>{mission.statement}</p>
{/*         
                <h2>Our Mission</h2>
                <p>Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.</p>
 */}            
            </div>
        </>
    );
}

export default Mission