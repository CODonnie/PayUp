import { Request, Response, NextFunction } from 'express';
import { verifyToken } from "../utils/jwt";

export const requireAuth = (req: Request, res: Response, next: NextFunction) => {
    const header = req.headers.authorization;
    if (!header) {
        return res.status(401).json({ message: "Unauthorized: No token provided" });
    }

    const token = header.replace("Bearer ", "");
    const payload = verifyToken(token);

    (req as any).user = payload;
    next();
};