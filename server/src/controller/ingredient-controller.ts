import { Request, Response } from "express";
import * as IngredientService from "../service/ingredient-service";

export const getAllIngredients = async (req: Request, res: Response) => {
    const ingredient = await IngredientService.getAllIngredients();
    res.json(ingredient);
};

export const getIngredientById = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const ingredient = await IngredientService.getIngredientById(id);
    res.json(ingredient);
};

export const getIngredientsByIds = async (req: Request, res: Response) => {
    const ids: number[] = req.body.ids;
    const ingredient = await IngredientService.getIngredientsByIds(ids);
    res.json(ingredient);
};

export const createIngredient = async (req: Request, res: Response) => {
    try{
        const name: string = req.body.name;
        const price: number = req.body.price;
        const status = await IngredientService.createIngredient(name, price);
        res.status(201).json(status);
    } catch (error) {
        console.error("Error creating ingredient:", error);
        res.status(400).json({ message: "Failed to create ingredient." });
    }
};