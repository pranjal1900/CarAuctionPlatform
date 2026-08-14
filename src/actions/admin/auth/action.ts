"use server";
import prisma from "@/db";
import { AdminRole } from "@prisma/client";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { serialize as serializeCookie } from 'cookie'; // Correct serialization method


const JWT_SECRET = process.env.JWT_SECRET || "yourSecretKey";

export const signup = async (data: any) => {
  try {
    const { email, password, confirmPassword, admin } = data;

    // Check if the user already exists
    const existingUser = await prisma.admin.findUnique({
      where: { email },
    });

    if (existingUser) {
      return { error: "User already exists" };
    }

    // Validate passwords match
    if (password !== confirmPassword) {
      return { error: "Passwords do not match" };
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create new user
    const newUser = await prisma.admin.create({
      data: {
        email,
        password: hashedPassword,
        firstName: admin.name.firstName,
        lastName: admin.name.lastName,
        socialSecurityNo: admin.socialSecurityNo,
        contactNo: admin.contactNo,
        role: AdminRole.ADMIN,
      },
    });

    return { success: true, user: newUser };
  } catch (error) {
    console.error("Error in signup function:", error);
    return { error: "An unexpected error occurred" };
  }
};

export const adminLogin = async (data: any) => {
  try {
    // Check if user exists in the admin table
    const user = await prisma.admin.findUnique({
      where: {
        email: data.email,
      },
    });

    if (!user) {
      return {
        error: "Invalid credentials",
      };
    }

    // Verify the password
    const isPasswordValid = await bcrypt.compare(data.password, user.password);

    if (!isPasswordValid) {
      return {
        error: "Invalid credentials",
      };
    }

    // Generate JWT token with user information
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
        name: `${user.firstName} ${user.lastName}`,
      },
      JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    // Set cookie options
    const cookieOptions = {
      httpOnly: true, // Makes the cookie inaccessible to JavaScript
      secure: process.env.NODE_ENV === 'production', // Use secure cookies in production (HTTPS)
      maxAge: 86400000, // Set cookie expiration to 1 day (in milliseconds)
      path: '/', // Cookie is valid for the entire domain
    };

    // Serialize the cookie to be set in the response headers
    const serializedCookie = serializeCookie('token', token, cookieOptions);

    // Return the token and user details with the cookie set in headers
    return {
      headers: {
        'Set-Cookie': serializedCookie, // Sets the cookie in the HTTP response headers
      },
      success: true,
      id: user.id,
      email: user.email,
      role: user.role,
      name: `${user.firstName} ${user.lastName}`,
      token,
    };

  } catch (error) {
    console.error("Error in login function:", error);
    return { error: "An unexpected error occurred" };
  }
};


export const superAdminSignup = async (data: any) => {
  try {
    const { email, password, confirmPassword, admin } = data;

    // Check if the user already exists
    const existingUser = await prisma.admin.findUnique({
      where: { email },
    });

    if (existingUser) {
      return { error: "User already exists" };
    }

    // Validate passwords match
    if (password !== confirmPassword) {
      return { error: "Passwords do not match" };
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create new user
    const newUser = await prisma.admin.create({
      data: {
        email,
        password: hashedPassword,
        firstName: admin.name.firstName,
        lastName: admin.name.lastName,
        socialSecurityNo: admin.socialSecurityNo,
        contactNo: admin.contactNo,
        role: AdminRole.SUPER_ADMIN,
      },
    });

    return { success: true, user: newUser };
  } catch (error) {
    console.error("Error in signup function:", error);
    return { error: "An unexpected error occurred" };
  }
};

export const superAdminLogin = async (data: any) => {
  try {
    // Check if user exists
    const user = await prisma.admin.findUnique({
      where: {
        email: data.email,
        role: AdminRole.SUPER_ADMIN,
      },
    });

    if (!user) {
      return {
        error: "Invalid credentials",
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
        role: user.role,
      },
      JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    return { success: true, user, token };
  } catch (error) {
    console.error("Error in login function:", error);
    return { error: "An unexpected error occurred" };
  }
};

export const verifyJWTToken = async (token: string): Promise<any> => {
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    return decoded; // Returns the decoded user info (id, email, role)
  } catch (error) {
    return null; // If the token is invalid or expired
  }
};
