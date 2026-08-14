"use server";

import prisma from "@/db/index";
import { welcomemail } from "@/services/nodemailer/mails/welcomemail";
import { resetPasswordMail } from "@/services/nodemailer/mails/resetPasswordMail";
import { sendMail } from "@/services/nodemailer/nodemailer";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import { serialize as serializeCookie } from 'cookie';


enum Role {
    PRIVATE,
    BUSINESS,
    ADMIN
}

export const privateRegistration = async (data: any) => {
    try {
        // Check if user already exists

        const alreadyExist = await prisma.user.findUnique({
            where: {
                email: data.email,
            },
        });

        if (alreadyExist) {
            return {
                error: "User already exists",
            };
        }

        // Hash the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(data.password, salt);

        // Create user with hashed password
        await prisma.user.create({
            data: {
                email: data.email,
                password: hashedPassword,
                name: data.privateCustomer.name,
                type: "private-user",
                postalNo: data.privateCustomer.postalNo,
                address: data.privateCustomer.address,
                city: data.privateCustomer.city,
                dateOfBirth: data.privateCustomer.dateOfBirth,
                contactNo: data.privateCustomer.contactNo,
                bidEmail: data.privateCustomer.bidEmail,
                acceptTerms: data.privateCustomer.acceptTerms,
                auctionsEmail: data.privateCustomer.auctionsEmail,
                emailForNotifications: data.privateCustomer.emailForNotifications,
            
            },
        });

        const mailContent = welcomemail(data.privateCustomer.name);

        sendMail(data.email, "Welcome to Nettauto", mailContent);
        // Return a simple success message
        console.log("Registration successful");
        return "Registration successful";
    } catch (error) {
        console.log(error);
        return {
            error: "Registration failed",
        };
    }
};


export const privateRegistrationEdit = async (data: any) => {
    try {
        
        // Hash the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(data.password, salt);

        // Create user with hashed password
        await prisma.user.update({
            where: {
                email: data.email,  
            },
            data: {
                email: data.email,
                name: data.privateCustomer.name,
                type: "private-user",
                postalNo: data.privateCustomer.postalNo,
                address: data.privateCustomer.address,
                city: data.privateCustomer.city,
                dateOfBirth: data.privateCustomer.dateOfBirth,
                contactNo: data.privateCustomer.contactNo,
                bidEmail: data.privateCustomer.bidEmail,
                auctionsEmail: data.privateCustomer.auctionsEmail,
                emailForNotifications: data.privateCustomer.emailForNotifications,
            },
        });

        const mailContent = welcomemail(data.privateCustomer.name);

        sendMail(data.email, "Welcome to Nettauto", mailContent);
        // Return a simple success message
        console.log("Registration successful");
        return "Registration successful";
    } catch (error) {
        console.log(error);
        return {
            error: "Registration failed",
        };
    }
};


export const businessRegistration = async (data: any) => {
    try {
        // Check if user already exists
        const alreadyExist = await prisma.user.findFirst({
            where: {
                email: data.email,
            },
        });

        if (alreadyExist) {
            return {
                error: "User already exists",
            };
        }

        // Hash the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(data.password, salt);

        // Create user with hashed password
        const user = await prisma.user.create({
            data: {
                email: data.email,
                password: hashedPassword,
                name: data.businessCustomer.name,
                type: "business-user",
                postalNo: data.businessCustomer.postalNo,
                address: data.businessCustomer.address,
                city: data.businessCustomer.city,
                dateOfBirth: data.businessCustomer.dateOfBirth,
                contactNo: data.businessCustomer.contactNo,
                bidEmail: data.businessCustomer.bidEmail,
                acceptTerms: data.businessCustomer.acceptTerms,
                auctionsEmail: data.businessCustomer.auctionsEmail,
                emailForNotifications: data.businessCustomer.emailForNotifications,
                organizationNo: data.businessCustomer.organizationNo,
                contactPerson: data.businessCustomer.contactPerson,
                companyName: data.businessCustomer.companyName,
                website: data.businessCustomer.website,
            },
        });

        return {
            message: "Registration successful",
            user,
            success: true,
        };
    } catch (error) {
        return {
            error: "Registration failed",
            details: error,
        };
    }
}


export const businessRegistrationUpdate = async (data: any) => {
    try {
        
        // Create user with hashed password
        const user = await prisma.user.update({
            where: {
                email: data.email,  
            },
            data: {
                email: data.email,
                name: data.businessCustomer.name,
                type: "business-user",
                postalNo: data.businessCustomer.postalNo,
                address: data.businessCustomer.address,
                city: data.businessCustomer.city,
                dateOfBirth: data.businessCustomer.dateOfBirth,
                contactNo: data.businessCustomer.contactNo,
                bidEmail: data.businessCustomer.bidEmail,
                acceptTerms: data.businessCustomer.acceptTerms,
                auctionsEmail: data.businessCustomer.auctionsEmail,
                emailForNotifications: data.businessCustomer.emailForNotifications,
                organizationNo: data.businessCustomer.organizationNo,
                contactPerson: data.businessCustomer.contactPerson,
                companyName: data.businessCustomer.companyName,
                website: data.businessCustomer.website,
            },
        });

        return {
            message: "Update successful",
            user,
            success: true,
        };
    } catch (error) {
        return {
            error: "Update failed",
            details: error,
        };
    }
}



// export const adminRegistration = async (data: any) => {
//     try {
//         // Check if user already exists
//         const alreadyExist = await prisma.superAdmin.findFirst({
//             where: {
//                 email: data.email,
//             },
//         });

//         if (alreadyExist) {
//             return {
//                 error: "User already exists",
//             };
//         }

//         // Hash the password
//         const salt = await bcrypt.genSalt(10);
//         const hashedPassword = await bcrypt.hash(data.password, salt);

//         // Create user with hashed password
//         const user = await prisma.user.create({
//             data: {
//                 ...data,
//                 password: hashedPassword,
//                 role: Role.ADMIN 
//             },
//         });

//         return user;
//     } catch (error) {
//         return {
//             error: "Registration failed",
//             details: error,
//         };
//     }
// }

const JWT_SECRET = process.env.JWT_SECRET || "yourSecretKey";

export const login = async (data: any) => {
    try {
        // Check if user exists
        const user = await prisma.user.findUnique({
            where: {
                email: data.email,
            },
        });

        if (!user) {
            return {
                error: "Invalid credentials",
            };
        }

        if (!user.isVerified) {
            return {
                error: "User is not verified",
            };
        }

        // Check if password is correct
        const isPasswordValid = await bcrypt.compare(data.password, user.password);

        if (!isPasswordValid) {
            return {
                error: "Invalid credentials",
            };
        }

        // Generate a JWT token with user details
        const token = jwt.sign(
            {
                id: user.id,
                email: user.email,
                role: user.type, // Assuming 'type' maps to roles
                isSeller: user.isSeller,
                isBuyer: user.isBuyer,
            },
            JWT_SECRET,
            {
                expiresIn: "1d",
            }
        );

        // Set cookie in the HTTP response headers
        const cookieOptions = {
            httpOnly: true, // The cookie is only accessible by the web server
            secure: process.env.NODE_ENV === 'production', // Use secure in production
            maxAge: 86400, // 1 day in seconds (not milliseconds)
            path: '/',
        };

        const serializedCookie = serializeCookie('token', token, cookieOptions);

        // Return the response with the cookie set
        return {
            headers: {
                'Set-Cookie': serializedCookie,
            },
            message: "User logged in successfully",
            name: user.name,
            token,
            id: user.id,
            email: user.email,
            role: user.type,
        };

    } catch ( error ) {
        console.log(error);
        return {
            error: "Login failed",
        };
    }
}


const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();


export const forgotPassword = async (email: string) => {
    try {
        // Check if user exists
        const user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            // Return generic message to avoid user enumeration
            return { message: "If an account with that email exists, a reset link has been sent." };
        }

        // Generate a short-lived JWT reset token (1 hour)
        const resetToken = jwt.sign(
            { id: user.id, email: user.email },
            process.env.JWT_SECRET || "yourSecretKey",
            { expiresIn: "1h" }
        );

        const baseUrl = process.env.BASE_URL || "http://localhost:3000";
        const resetLink = `${baseUrl}/reset-password?token=${resetToken}`;

        const mailContent = resetPasswordMail(user.name || user.email, resetLink);
        await sendMail(email, "Reset Your Car Auction Platform Password", mailContent);

        return { message: "If an account with that email exists, a reset link has been sent." };
    } catch (error) {
        console.error("Forgot password error:", error);
        return {
            error: "An unexpected error occurred. Please try again.",
        };
    }
}
