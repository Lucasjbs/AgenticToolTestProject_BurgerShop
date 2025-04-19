import { Request, Response } from "express";
import * as BurgerService from "../service/burger-service";
import { IBurger } from "../model";

export const getAllBurgers = async (req: Request, res: Response) => {
  const burgers = await BurgerService.getAllBurgers();
  res.json(burgers);
};

export const getBurgerById = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const burger = await BurgerService.getBurgerById(id);
  res.json(burger);
};

export const getBurgersByIds = async (req: Request, res: Response) => {
  const ids: number[] = req.body.ids;
  const burgers = await BurgerService.getBurgersByIds(ids);
  res.json(burgers);
};

export const createBurger = async (req: Request, res: Response) => {
  try {
    const {
      name,
      price,
      category,
      description,
      image_url,
      ingredients,
    } = req.body;

    const parsedPrice: number = parseFloat(price);
    const parsedIngredients: number[] = ingredients.map((i: any) => Number(i));

    const newBurger: IBurger = {
      id: 0,
      name,
      price: parsedPrice,
      category,
      description,
      image_url,
      ingredients: parsedIngredients,
    };

    const status = await BurgerService.createBurger(newBurger);
    res.status(201).json(status);
  } catch (error) {
    console.error("Error creating burger:", error);
    res.status(400).json({ message: "Failed to create burger." });
  }
};