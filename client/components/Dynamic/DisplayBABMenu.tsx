
import { ChangeEvent, useState, useEffect } from "react";

// interfaces for saving checkout
interface Ingredient {
  ingredient_id: number;
  ingredient_name: string;
  price: number;
}

interface CheckoutLineItem {
  burger_id: number;
  price: number;
  burger_name: string;
  image_url: string;
  removed_ingredients: Ingredient[];
  ingredient_list: Ingredient[];
}

interface CheckoutData {
  id: number;
  user_token: string;
  user_name: string;
  subtotal: number;
  tax: number;
  total: number;
  created_at: string;
  checkout_line_items: CheckoutLineItem[];
}

interface SavedItem {
    burger_id?: number;
    ingredient_list?: number[];
}

// interface for displaying menu items
interface IIngredient {
    id: number;
    name: string;
    price: number;
}

interface IMenuItem {
    id: number;
    name: string;
    price: number;
    description: string;
    category: 'Burgers' | 'Sides' | 'Drinks';
    image?: string;
    ingredients: number[];
}

interface ICheckedIngredients {
    ingredient_id: number;
    checked: boolean;
}

function DisplayBABMenu() {
    const [ingredientData, setingredientData] = useState<IIngredient[]>([]);
    const [checkout, setCheckout] = useState<CheckoutData | null>(null);
    const [checkedIngredients, setCheckedIngredients] = useState<ICheckedIngredients[]>([]);

    // get all ingredients in the database
    useEffect(() => {
        const fetchIngredients = async () => {
            const ingredientList: IIngredient[] = [];
            let acc = 1;
            let response;

            try {


                do {
                    response = await fetch(`http://localhost:8080/api/ingredients/${acc}`);

                    if (!response.ok) break;

                    const data: IIngredient = await response.json();
                    ingredientList.push(data);
                    
                    acc++;
                } while (true);

                


            } catch (error) {
                console.log("Error fetching ingredients:", error);
            }

            setingredientData(ingredientList);

        };

        fetchIngredients();
    }, []);

    useEffect(() => {
        function initialIngredientStatus() {
            const checked = ingredientData.map(item => ({ ingredient_id: item.id, checked: false }))
            setCheckedIngredients(checked);
        }
        
        initialIngredientStatus()
    }, [ingredientData]);

    //get and store order
        useEffect(() => {
            async function fetchCheckout() {
                try {
                    const response = await fetch("http://localhost:8080/api/checkout/get-by-token", {
                    method: "GET",
                    headers: {
                        "user_token": "34n1r#9tokeng",
                    },
                    });
    
                    if (!response.ok) {
                    throw new Error("Failed to fetch checkout data");
                    }
    
                    const data: CheckoutData = await response.json();
                    setCheckout(data);
                } catch (error) {
                    console.error("Error:", error);
                }
            }
    
            fetchCheckout();
        }, []);

    const handleChange = (index: number) => (event: ChangeEvent<HTMLInputElement>) => {
        const newChecked = [...checkedIngredients];
        newChecked[index].checked = event.target.checked;
        setCheckedIngredients(newChecked);
        console.log("checked:")
        console.log(checkedIngredients);
    };

    return (
        <>
            <h2>Build-A-Burger</h2>
            <div>
                {ingredientData.map((ingredient, index) => (
                    <div key={ingredient.id}>
                        <input
                            type="checkbox"
                            id={`ingredient-${ingredient.id}`}
                            checked={checkedIngredients[index]?.checked ?? true}
                            onChange={handleChange(index)}
                        />
                        <label htmlFor={`ingredient-${ingredient.id}`}>
                            {ingredient.name} (${ingredient.price.toFixed(2)})
                        </label>
                    </div>
                ))}
                
            </div>
            <button>Add to Cart</button>
        </>
    );
}

export default DisplayBABMenu;