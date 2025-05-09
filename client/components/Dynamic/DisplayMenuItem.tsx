
import { ChangeEvent, useState, useEffect } from "react";

interface IIngredient {
    id: number;
    name: string;
    price: number;
}

function DisplayMenuItem(menuItem: {
    id: number;
    name: string;
    price: number;
    category: string;
    description: string;
    ingredients: number[];
    image?: string;
}) {
    const [ingredientNames, setIngredientNames] = useState<string[]>([]);
    const [checkedIngredients, setCheckedIngredients] = useState<boolean[]>(
        menuItem.ingredients.map(() => true) // defaulting all checkboxes to checked
    );

    useEffect(() => {
        const fetchIngredients = async () => {
            try {
                const names: string[] = [];
                for (const ingredientId of menuItem.ingredients) {
                    const response = await fetch(
                        "http://localhost:8080/api/ingredients/" + ingredientId
                    );
                    const data: IIngredient = await response.json();
                    names.push(data.name);
                }
                setIngredientNames(names);
            } catch (error) {
                console.log("Error fetching ingredients:", error);
            }
        };

        fetchIngredients();
    }, [menuItem.ingredients]);

    const handleChange = (index: number) => (event: ChangeEvent<HTMLInputElement>) => {
        const newCheckedIngredients = [...checkedIngredients];
        newCheckedIngredients[index] = event.target.checked;
        setCheckedIngredients(newCheckedIngredients);
    };

    return (
        <>
            <h2>{menuItem.name}</h2>
            <div>
                {menuItem.ingredients.map((ingredient, index) => (
                    <div key={ingredient}>
                        <input
                            type="checkbox"
                            id={ingredient.toString()}
                            checked={checkedIngredients[index]}
                            onChange={handleChange(index)}
                        />
                        <label htmlFor={ingredient.toString()}>
                            {ingredientNames[index]}
                        </label>
                    </div>
                ))}
            </div>
            {menuItem.image && <img src={menuItem.image} alt={menuItem.name} />}
            <p>{menuItem.description}</p>
        </>
    );
}

export default DisplayMenuItem;