import * as burgerDAO from "../dao/burger";
import * as ingredientDAO from "../dao/ingredient";
import * as orderDAO from "../dao/order";
import * as standardIngredientDAO from "../dao/burger_ingredient";
import * as lineItemsDAO from "../dao/line_items";
import * as lineItemIngredientsDAO from "../dao/line_item_ingredients";
import { IOrderLineItem } from "../model";

// In precent, 2 = 2%
const TAX = 2;

async function checkIfBurgersAndIngredientsExists(checkout_data: IOrderLineItem[]): Promise<boolean> {
  const burgerIDs = await burgerDAO.getAllBurgersIds();
  const ingredientIDs = await ingredientDAO.getAllIngredientsIds();

  const burgerIdSet = new Set(burgerIDs.map(b => b.id));
  const ingredientIdSet = new Set(ingredientIDs.map(b => b.id));

  let allLineItemsExists = true;
  checkout_data.forEach(item => {
    if(!burgerIdSet.has(item.burger_id)) allLineItemsExists = false;
    if(!item.ingredient_list.every(id => ingredientIdSet.has(id))) allLineItemsExists = false;
  });
  
  return allLineItemsExists;
}

async function checkAndValidatePreviousUserToken(user_token: string): Promise<string | void> {
  const orderToken = await orderDAO.getOrderByToken(user_token);
  if(orderToken){
    const status = await orderDAO.deleteOrderByToken(user_token);
  }

  // TO-DO: Return new Token
  return;
}

async function calculateSubtotal(checkout_data: IOrderLineItem[]): Promise<number> {
  const burgerIds = [...new Set(checkout_data.map(item => item.burger_id))];
  const allIngredientIds = [...new Set(checkout_data.flatMap(item => item.ingredient_list))];

  const burgers = await burgerDAO.getBurgersByIds(burgerIds);
  const ingredients = await ingredientDAO.getIngredientsByIds(allIngredientIds);

  const burgerStandardIngredients = await standardIngredientDAO.getStandardIngredientsByBurgerIds(burgerIds);

  const burgersMap = new Map(burgers.map(burger => [burger.id, burger]));
  const ingredientsMap = new Map(ingredients.map(ingredient => [ingredient.id, ingredient]));

  // Map Standard Ingredients to each Burger:
  const standardIngredientsMap = new Map<number, Set<number>>();
  for (const { burger_id, ingredient_id } of burgerStandardIngredients) {
    if (!standardIngredientsMap.has(burger_id)) {
      standardIngredientsMap.set(burger_id, new Set());
    }
    standardIngredientsMap.get(burger_id)!.add(ingredient_id);
  }

  let subtotal = 0;

  for (const data of checkout_data) {
    const burger = burgersMap.get(data.burger_id);
    if (!burger) continue; // Prevent null, just in case
    subtotal += burger.price; // Add burger price

    const standardIngredientSet = standardIngredientsMap.get(data.burger_id) || new Set();

    for (const ingredientId of data.ingredient_list) {
      if (!standardIngredientSet.has(ingredientId)) {
        const ingredient = ingredientsMap.get(ingredientId);
        if (ingredient) {
          subtotal += ingredient.price; // add only extra ingredient price
        }
      }
    }
  }

  return subtotal;
}

export async function saveCheckout(user_token: string, user_name: string, checkout_data: IOrderLineItem[]): Promise<string[]> {

  const lineItemsExists = await checkIfBurgersAndIngredientsExists(checkout_data)
  if(!lineItemsExists){
    return [];
  }

  const token = await checkAndValidatePreviousUserToken(user_token);

  const subtotal = await calculateSubtotal(checkout_data);
  const total = (subtotal * TAX / 100) + subtotal;


  const orderId = await orderDAO.saveOrder(user_token, user_name, subtotal, TAX, total);
  
  const burgerIds = [...new Set(checkout_data.map(item => item.burger_id))];

  const lineItemIds = await lineItemsDAO.saveLineItems(orderId, burgerIds);
  const ingredientLists = checkout_data.map(item => item.ingredient_list);

  await lineItemIngredientsDAO.saveLineItemIngredients(lineItemIds, ingredientLists);

  return ["Success"];
}
