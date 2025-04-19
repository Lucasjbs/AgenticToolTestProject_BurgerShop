import { Request, Response } from "express";
import * as CheckoutService from "../service/checkout-service";

export const getUserCheckout = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
}

export const saveUserCheckout = async (req: Request, res: Response) => {
    try {
        const { user_token, user_name, checkout_data } = req.body;
        // const buildLineItem = checkout_data;
        // const status = await CheckoutService.checkout(name, price);
        
    } catch (error) {
        
    }
}