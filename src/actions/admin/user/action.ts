import prisma from "@/db";
import { UserType } from "@/types";
import bcrypt from "bcryptjs";
import { FaDiagramSuccessor } from "react-icons/fa6";

export const getUserforReview = async () => {

    try {
        
        const users = await prisma.user.findMany({
            where: {
                isVerified: false
            }
        });

        return {
            users,
            success: true
        };


    } catch (error) {

        return {
            error: "An unexpected error occurred",
        }
    
    }    

}

export const approveUser = async (email: string) => {

    try {
        
        const isUser= await prisma.user.findUnique({
            where: {
                email
            },
        });

        if(!isUser) {
            return {
                error: "User not found"
            }
        }

        const user = await prisma.user.update({
            where: {
                email
            },
            data: {
                isVerified: true
            }
        });

        return {
            success: true,
            user
        }

    } catch (error) {

        return {
            error: "An unexpected error occurred",
        }

    }

}

export const getBussinessUser = async () => {
    
    try {
        
        const users = await prisma.user.findMany({
            where: {
                type: UserType.BUSINESS
            }
        });

        return users;
    } catch (error) {
        return {
            error: "An unexpected error occurred",
        }
    }
}

export const getPrivateUser = async () => {

    try {
        
        const users = await prisma.user.findMany({
            where: {
                type: UserType.PRIVATE
            }
        });

        return users;
    } catch (error) {
        return {
            error: "An unexpected error occurred",
        }
    }
}

export const getUserHistory = async (id: string) => {
    
    try {
        
        const user = await prisma.user.findUnique({
            where: {
                id
            }
        });

        if(!user) {
            return {
                error: "User not found"
            }
        }

        return {
            success: true,
            user
        }

    } catch (error) {
        return {
            error: "An unexpected error occurred",
        }
    }

}

export const deleteUser = async (id: string) => {
    
    try {
        
        const user = await prisma.user.findUnique({
            where: {
                id
            }
        });

        if(!user) {
            return {
                error: "User not found"
            }
        }

        await prisma.user.delete({
            where: {
                id
            }
        });

        return {
            success: true
        }

    } catch (error) {
        return {
            error: "An unexpected error occurred",
        }
    }

}

export const blockUser = async (id: string) => {
        
    try {
        
        const user = await prisma.user.findUnique({
            where: {
                id
            }
        });

        if(!user) {
            return {
                error: "User not found"
            }
        }

        await prisma.user.update({
            where: {
                id
            },
            data: {
                isVerified: false,
                notVerifyReason: "User blocked by admin"
            }
        });

        return {
            success: true
        }

    } catch (error) {
        return {
            error: "An unexpected error occurred",
        }
    }

}

export const unblockUser = async (id: string) => {
        
    try {
        
        const user = await prisma.user.findUnique({
            where: {
                id
            }
        });

        if(!user) {
            return {
                error: "User not found"
            }
        }

        await prisma.user.update({
            where: {
                id
            },
            data: {
                isVerified: true,
                notVerifyReason: null
            }
        });

        return {
            success: true
        }

    } catch (error) {
        return {
            error: "An unexpected error occurred",
        }
    }

}

export const getBlockedUsers = async () => {
    
    try {
        
        const users = await prisma.user.findMany({
            where: {
                isVerified: false,
                notVerifyReason: {
                    not: null
                }
            }
        });

        return users;
    } catch (error) {
        return {
            error: "An unexpected error occurred",
        }
    }
}

export const getUnverifiedUsers = async () => {
    
    try {
        
        const users = await prisma.user.findMany({
            where: {
                isVerified: false,
                notVerifyReason: null
            }
        });

        return users;
    } catch (error) {
        return {
            error: "An unexpected error occurred",
        }
    }
}

export const updateUserDetails = async (id: string, data: any) => {
        
    try {
        
        const user = await prisma.user.findUnique({
            where: {
                id
            }
        });

        if(!user) {
            return {
                error: "User not found"
            }
        }

        await prisma.user.update({
            where: {
                id
            },
            data
        });

        return {
            success: true
        }

    } catch (error) {
        return {
            error: "An unexpected error occurred",
        }
    }

}

export const updateUserPassword = async (id: string, data: any) => {
        
        try {
            
            const user = await prisma.user.findUnique({
                where: {
                    id
                }
            });
    
            if(!user) {
                return {
                    error: "User not found"
                }
            }
    
            // const isPasswordValid = await bcrypt.compare(data.oldPassword, user.password);
    
            // if(!isPasswordValid) {
            //     return {
            //         error: "Invalid password"
            //     }
            // }
    
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(data.newPassword, salt);
    
            await prisma.user.update({
                where: {
                    id
                },
                data: {
                    password: hashedPassword
                }
            });
    
            return {
                success: true
            }
    
        } catch (error) {
            return {
                error: "An unexpected error occurred",
            }
        }
    
    }