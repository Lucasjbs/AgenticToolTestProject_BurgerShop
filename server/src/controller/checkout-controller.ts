import { Request, Response } from "express";
import * as CheckoutService from "../service/checkout-service";
import { IOrderLineItem } from "../model";

export const getCheckoutByToken = async (req: Request, res: Response) => {
    const user_token: string = req.headers["user_token"] as string;
    const user_order = await CheckoutService.getCheckoutByToken(user_token);
    res.json(user_order);
}

export const saveUserCheckout = async (req: Request, res: Response) => {
    try {
        const user_token: string = req.headers["user_token"] as string;
        const user_name: string = req.body.user_name;
        const checkout_data: IOrderLineItem[] = req.body.checkout_data;

        const status = await CheckoutService.saveCheckout(user_token, user_name, checkout_data);
    } catch (error) {
        
    }
    res.status(201).json("Success");
}