import { NextResponse } from "next/server";
import prisma from "@/db";
import { NextRequest } from "next/server";
import { verifyJWTToken } from "@/actions/admin/auth/action";
import { cloudinary } from "@/config/cloudinary";
import { UploadApiErrorResponse, UploadApiResponse } from "cloudinary";
import { AdminRole } from "@/types";


export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const auctionFolder = await prisma.auctionFolders.findMany({
      include: {
        auction: true,
      },
    });

    return NextResponse.json({
      auctionFolder,
      success: true,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "An unexpected error occurred", success: false },
      { status: 500 }
    );
  }
}




type UploadResponse =
  | { success: true; result?: any }
  | { success: false; error: any };

const uploadToCloudinary = (
  file: File,
  folder: string,
  resourceType: "image" | "raw" = "image"
): Promise<UploadResponse> => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: folder,
        resource_type: resourceType,
      },
      (error, result) => {
        if (error) reject({ success: false, error });
        else resolve({ success: true, result });
      }
    );

    // Convert File to Buffer
    file.arrayBuffer().then((buffer) => {
      const uint8Array = new Uint8Array(buffer);
      uploadStream.end(uint8Array);
    });
  });
};

export async function POST(req: NextRequest) {
  try {
    // Extract the token from cookies
    const { cookies } = req;
    const authHeader = cookies.get("token");

    if (!authHeader) {
      return NextResponse.json(
        { message: "Authorization header missing" },
        { status: 401 }
      );
    }

    // Verify user
    const user = await verifyJWTToken(authHeader.value);
    if (!user) {
      return NextResponse.json({ message: "Invalid token" }, { status: 401 });
    }

    // Ensure the user has appropriate permissions
    if (user.role !== "SUPER_ADMIN") {
      return NextResponse.json(
        { message: "Unauthorized access" },
        { status: 403 }
      );
    }

    // Parse form data
    const formData = await req.formData();
    const folderName = formData.get("folderName") as string;
    const subtitle = formData.get("subtitle") as string;
    const description = formData.get("description") as string;
    const businessCustomerOnly = formData.get("businessCustomerOnly") === "true"; // handle boolean
    const passwordRequired = formData.has("password");
    const password = passwordRequired ? (formData.get("password") as string) : null;

    // Handle image uploads
    const imageLinks: string[] = [];
    for (let i = 0; formData.get(`images[${i}]`); i++) {
      const file = formData.get(`images[${i}]`) as File;
      const uploadResult = await uploadToCloudinary(file, "folder-images", "image");
      if (uploadResult.success && uploadResult.result) {
        imageLinks.push(uploadResult.result.secure_url);
      } else {
        return NextResponse.json(
          { message: "Failed to upload image" },
          { status: 500 }
        );
      }
    }

    // Save folder information to Prisma
    const folder = await prisma.auctionFolders.create({
      data: {
        folderName: folderName,
        subtitle,
        description,
        businessCustomerOnly,
        passwordRequired,
        password: passwordRequired ? password : null,
        images: imageLinks,
      },
    });

    // Return the created folder object as a response
    return NextResponse.json({ success: true, folder });
  } catch (error) {
    console.error("Error creating folder:", error);
    return NextResponse.json(
      { message: "An unexpected error occurred", success: false },
      { status: 500 }
    );
  }
}


