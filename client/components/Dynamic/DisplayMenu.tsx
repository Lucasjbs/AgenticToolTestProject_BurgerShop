import { JSX } from "react";

function DisplayMenu (menu :{itemsList : string[][]}) { 

    let tempArray = [];
    let menuSections = [];

    for(let i = 0; i < menu.itemsList.length; i++) {
        tempArray.push(menu.itemsList[i][1]);
    }

    let categories = new Set(tempArray);


    let menuDisplay : JSX.Element[] = [];

    for(const c of categories) {
        menuSections.push(      <div className="menu-category">
                                    <h2>{c}</h2>
                                    <hr />
                                </div> );
        for(let j = 0; j < menu.itemsList.length; j++) {
            if(menu.itemsList[j][1].toString() === c) {
                menuSections.push(  <div className="menu-item">
                                        <a>{menu.itemsList[j][0]}</a>
                                        <div className="menu-item-guide"></div>
                                        <p>{menu.itemsList[j][2]}</p>
                                        <button className="menu-add-button">+ Add</button>
                                    </div> )
            }
        }
    }
    return(
        <>
            {menuSections.map(food => food)}
            <div className="spacer"></div>
        </>
    );

} 

export default DisplayMenu