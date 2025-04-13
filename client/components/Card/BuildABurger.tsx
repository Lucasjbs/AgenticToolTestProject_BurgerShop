import Image from "next/image";

function BuildABurger(bab: {imageSrc : string,
                            imageAlt :string,
                            buttonLabel : string,
                            buttonLink : string,
                            pageDescription : string}) {
    return(
        <>
            <div className="build-a-burger">
                <Image
                    src={bab.imageSrc}
                    alt={bab.imageAlt}
                    width={300}
                    objectFit="cover"
                    draggable={false}
                />
                <button className="build-a-burger-button">{bab.buttonLabel}</button>    
            </div>
            <div className="menu-description">
                <p>{bab.pageDescription}</p>    
            </div>
        </>
    );
}

export default BuildABurger