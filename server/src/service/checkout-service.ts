import * as burgerDAO from "../dao/burger";
import * as ingredientDAO from "../dao/ingredient";
import * as orderDAO from "../dao/order";
import * as standardIngredientDAO from "../dao/burger_ingredient";
import * as lineItemsDAO from "../dao/line_items";
import * as lineItemIngredientsDAO from "../dao/line_item_ingredients";
import { IBurger, IIngredient, ILineItemIngredient, IOrder, IOrderLineItem } from "../model";

// In precent, 2 = 2%
const TAX = 2;

async function checkIfBurgersAndIngredientsExists(checkout_data: IOrderLineItem[]): Promise<boolean> {
  const burgerIDs = await burgerDAO.getAllBurgersIds();
  const ingredientIDs = await ingredientDAO.getAllIngredientsIds();

  const burgerIdSet = new Set(burgerIDs.map(b => b.id));
  const ingredientIdSet = new Set(ingredientIDs.map(b => b.id));

  let allLineItemsExists = true;
  checkout_data.forEach(item => {
    if (!burgerIdSet.has(item.burger_id)) allLineItemsExists = false;
    if (!item.ingredient_list.every(id => ingredientIdSet.has(id))) allLineItemsExists = false;
  });

  return allLineItemsExists;
}

async function checkAndValidatePreviousUserToken(user_token: string): Promise<string | void> {
  const orderToken = await orderDAO.getOrderByToken(user_token);
  if (orderToken) {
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
          subtotal += ingredient.price; // Add only extra ingredient prices
        }
      }
    }
  }

  return subtotal;
}

export async function saveCheckout(user_token: string, user_name: string, checkout_data: IOrderLineItem[]): Promise<string[]> {

  const lineItemsExists = await checkIfBurgersAndIngredientsExists(checkout_data)
  if (!lineItemsExists) {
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

function mergeCheckoutPayload(
  orderData: IOrder,
  lineItemData: IOrderLineItem[],
  lineItemIngredientsData: ILineItemIngredient[],
  burgerData: IBurger[],
  ingredientData: IIngredient[],
  burgerStandardIngredients: any[]
) {
  const ingredientMap = new Map(ingredientData.map(i => [i.id, i]));
  const burgerMap = new Map(burgerData.map(b => [b.id, b]));
  const standardIngredientMap = new Map<number, Set<number>>();

  // Shit ton of AI Generated Array Merge Code
  for (const bsi of burgerStandardIngredients) {
    if (!standardIngredientMap.has(bsi.burger_id)) {
      standardIngredientMap.set(bsi.burger_id, new Set());
    }
    standardIngredientMap.get(bsi.burger_id)!.add(bsi.ingredient_id);
  }

  const checkout_line_items = lineItemData.map(item => {
      const burger = burgerMap.get(item.burger_id)!;
      const userIngredientIds = lineItemIngredientsData.filter(lii => lii.line_item_id === item.id).map(lii => lii.ingredient_id);
      
      const stdIngredientSet = standardIngredientMap.get(item.burger_id) || new Set<number>();
      const removedIngredientIds = [...stdIngredientSet].filter(id => !userIngredientIds.includes(id));

      const ingredient_list =  userIngredientIds.map(id => {
        const ing = ingredientMap.get(id)!;
        
        return {
          ingredient_id: ing.id,
          ingredient_name: ing.name,
          price: ing.price
        };
      });

      const removed_ingredients = removedIngredientIds.map(id => {
        const ing = ingredientMap.get(id)!;

        return {
          ingredient_id: ing.id,
          ingredient_name: ing.name,
          price: ing.price
        };
      });

      return {
        burger_id: burger.id,
        price: burger.price,
        burger_name: burger.name,
        image_url: burger.image_url,
        removed_ingredients,
        ingredient_list
      };
  });

  return {
    id: orderData.id,
    user_token: orderData.user_token,
    user_name: orderData.user_name,
    subtotal: orderData.subtotal,
    tax: orderData.tax,
    total: orderData.total,
    created_at: orderData.created_at.toString().replace('T', ' ').split('.')[0],
    checkout_line_items
  };
}

export async function getCheckoutByToken(user_token: string) {
  const orderData = await orderDAO.getOrderByToken(user_token);

  // TO-DO: Return, IF Order doesn't exist

  // Get Burgers and Ingredients IDs for this Order
  const lineItemData = await lineItemsDAO.getLineItemsByOrder(orderData.id);
  const line_item_ids = lineItemData.map(item => item.id);
  const lineItemIngredientsData = await lineItemIngredientsDAO.getLineItemIngredients(line_item_ids);

  // Use Array Set to return unique IDs (This can be an internal function later)
  const line_item_burger_ids = Array.from(new Set(lineItemData.map(item => item.burger_id)));

  const burger_data = await burgerDAO.getBurgersByIds(line_item_burger_ids);
  const burger_standard_ingredients = await standardIngredientDAO.getStandardIngredientsByBurgerIds(line_item_burger_ids);

  const line_item_ingredient_ids = Array.from(new Set([
    ...lineItemIngredientsData.map(item => item.ingredient_id),
    ...burger_standard_ingredients.map(item => item.ingredient_id)
  ]));
  const ingredient_data = await ingredientDAO.getIngredientsByIds(line_item_ingredient_ids);

  const payload = mergeCheckoutPayload(
    orderData, 
    lineItemData, 
    lineItemIngredientsData, 
    burger_data, 
    ingredient_data, 
    burger_standard_ingredients
  );

  // REFACTOR TYPES

  return payload;
}