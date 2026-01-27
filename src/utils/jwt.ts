import jwt from 'jsonwebtoken';
import { env } from '../config/env';

export type JwtPayload = {
    userId: string;
    role: string;
};

export const signToken = (payload: JwtPayload) =>
    jwt.sign(payload, env.JWT_SECRET, { expiresIn: "15m"});

export const verifyToken = (token: string) => 
    jwt.verify(token, env.JWT_SECRET) as JwtPayload;