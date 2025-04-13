import { Request, Response } from "express";
import * as BurgerService from "../service/burger-service";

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

export const createBurgerWithIngredients = async (req: Request, res: Response) => {
  const { name, ingredients } = req.body;
  const burger = await BurgerService.createBurgerWithIngredients(name, ingredients);
  res.status(201).json(burger);
};