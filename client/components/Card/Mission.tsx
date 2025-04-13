
function Mission(mission : {headline : string, 
                            statement : string}) {

    return(
        <>
            <div className="mission-statement">
                <h2>{mission.headline}</h2>
                <p>{mission.statement}</p>
            </div>
        </>
    );
}

export default Mission