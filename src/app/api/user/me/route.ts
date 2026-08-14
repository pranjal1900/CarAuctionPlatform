import { NextRequest, NextResponse } from "next/server";
import prisma from "@/db";
import { verifyJWTToken } from "@/actions/admin/auth/action";

export const dynamic = 'force-dynamic';


export async function GET(req: NextRequest) {
    // console.log(req);
    try {
  
      const {cookies} = req;
      const authHeader = cookies.get("token");  
      if (!authHeader) {
        return NextResponse.json(
          { message: "Authorization header missing or malformed" },
          { status: 401 }
        );
      }
      const user = await verifyJWTToken(authHeader!.value);
      console.log(user);
      if (!user) {
        return NextResponse.json({ message: "Invalid token" }, { status: 401 });
      }
      const id = user.id;

  
      const userDetails = await prisma.user.findUnique({
        where: {
          id,
        },
        include:{
            assignedAdmin:{
                select:{
                    firstName:true,
                    lastName:true,
                    email:true,
                    contactNo:true,
                }
            }
        }
      });
  
      return NextResponse.json({
        userDetails: userDetails,
        success: true,
      });
    } catch (error) {
      console.log(error);
      return NextResponse.json(
        { error: "An unexpected error occurred", success: false },
        { status: 500 }
      );
    }
  }
  
