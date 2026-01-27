import { Request, Response } from 'express';
import { LoginSchema, RegisterSchema } from './auth.schema';
import { LoginUser, RegisterUser } from './auth.service';

export const register = async (req: Request, res: Response) => {
    const data = RegisterSchema.parse(req.body);
    const result = await RegisterUser(data.email, data.password);

    res.status(201).json(result);
};

export const login = async (req: Request, res: Response) => {
    const data = LoginSchema.parse(req.body);
    const result = await LoginUser(data.email, data.password);

    res.status(200).json(result);
}