import prisma from "../../config/prisma";
import { hashPassword, verifyPassword } from "../../utils/password";
import { Role } from "../../generated/prisma/enums";
import { signToken } from "../../utils/jwt";


export const RegisterUser = async (email: string, password: string) => {
    const existingUser = await prisma.user.findUnique({ where: { email } })

    if (existingUser) {
        throw new Error('User already exists');
    }

    const user = await prisma.user.create({
        data: {
            email,
            passwordHash: await hashPassword(password),
            role: Role.MERCHANT,
            wallets: {
                create: {
                    currency: "NGN",
                },
            }
        }
    });

    return {
        token: signToken({ userId: user.id, role: user.role }),
        user: {
            id: user.id,
            email: user.email,
            role: user.role,
        }
    };
};

export const LoginUser = async (email: string, password: string) => {
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user || !user.isActive) {
        throw new Error('Invalid credentials');
    }

    const valid = await verifyPassword(password, user.passwordHash);
    if (!valid) {
        throw new Error('Invalid credentials');
    };

    return {
        token: signToken({ userId: user.id, role: user.role }),
        user: {
            id: user.id,
            email: user.email,
            role: user.role,
        }
    };
};