import Image from "next/image";
import DisplayBABMenu from "../Dynamic/DisplayBABMenu";
import { useState } from "react";

function BuildABurger(bab: {imageSrc : string,
                            imageAlt :string,
                            buttonLabel : string,
                            pageDescription : string}) {

    const [showBABOverlay, setBABOverlay] = useState(false);
    
    const displayBAB = () => {
        setBABOverlay(true);  
    };

    const closeBAB = () => {
        setBABOverlay(false);  
    };

    return(
        <>
            <div className="build-a-burger">
                <Image
                    src={bab.imageSrc}
                    alt={bab.imageAlt}
                    width={300}
                    height={300}
                    objectFit="cover"
                    draggable={false}
                />
                <button className="build-a-burger-button" onClick={displayBAB}>{bab.buttonLabel}</button>
                
            </div>
            <div className="menu-description">
                <p>{bab.pageDescription}</p>
            </div>

            {showBABOverlay && 
                <div className="BAB-overlay" onClick={closeBAB}>
                    <div className="BAB-popup" onClick={(e) => e.stopPropagation()}>
                        <DisplayBABMenu onClose={closeBAB}/>
                        <button className="close-button" onClick={closeBAB}>×</button>
                    </div>
                </div>
            }
        </>
    );
}

export default BuildABurger