import { NextRequest, NextResponse } from "next/server";
import prisma from "@/db";
import { verifyJWTToken } from "@/actions/admin/auth/action";
import { cloudinary } from "@/config/cloudinary";
import { UploadApiErrorResponse, UploadApiResponse } from "cloudinary";
// import { error } from "console";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  // console.log(req);
  try {
    const { cookies } = req;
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

    // const isAuctionOpen = await prisma.info.findUnique({
    //   where: {
    //     id: "1",
    //   },
    // });

    // if (!isAuctionOpen?.isAuctionOpened) {
    //   return NextResponse.json(
    //     { message: "Auction is not opened yet", success: false },
    //     { status: 401 }
    //   );
    // }


    const id = user.id;

    const auctions = await prisma.user.findUnique({
      where: {
        id,
      },
      include: {
        auctions: true,
      },
    });

    return NextResponse.json({
      auctions,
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

// Upload response type
type UploadResponse =
  | { success: true; result?: any }
  | { success: false; error: any };

// Upload files to Cloudinary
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
    // Check for Authorization token
    const { cookies } = req;
    const authHeader = cookies.get("token");

    if (!authHeader) {
      return NextResponse.json(
        { message: "Authorization header missing" },
        { status: 401 }
      );
    }

    // Verify token and get user
    const user = await verifyJWTToken(authHeader.value);
    if (!user) {
      return NextResponse.json({ message: "Invalid token" }, { status: 401 });
    }
    const userId = user.id;

    // Parse the form data
    const formData = await req.formData();

    // Extract form fields
    const carRegistrationNo = formData.get("carRegistrationNo") as string;
    const place = formData.get("place") as string;
    const description = formData.get("description") as string;
    const brand = formData.get("brand") as string;
    const model = formData.get("model") as string;
    const yearModel = formData.get("yearModel") as string;
    const kilometer = formData.get("kilometer") as string;
    const cylinderVolume = formData.get("cylinderVolume") as string;
    const effect = formData.get("effect") as string;
    const color = formData.get("color") as string;
    const gearType = formData.get("gearType") as string;
    const operatingType = formData.get("operatingType") as string;
    const minimumPrice = parseInt(formData.get("minimumPrice") as string);
    const fuel = formData.get("fuel") as string;
    const descriptionCondition = formData.get("descriptionCondition") as string;
    const auctionTime = formData.get("auctionTime") as string;
    const equipment = JSON.parse(formData.get("equipment") as string);

    // Handle file uploads
    const imageLinks: string[] = [];
    const pdfLinks: string[] = [];

    // Upload images
    for (let i = 0; formData.get(`images[${i}]`); i++) {
      const file = formData.get(`images[${i}]`) as File;
      const uploadResult = await uploadToCloudinary(
        file,
        "product-images",
        "image"
      );
      if (uploadResult.success && uploadResult.result) {
        imageLinks.push(uploadResult.result.secure_url);
      } else {
        return NextResponse.json(
          { error: "Failed to upload image", success: false },
          { status: 500 }
        );
      }
    }

    // Upload PDFs
    for (let i = 0; formData.get(`pdfs[${i}]`); i++) {
      const file = formData.get(`pdfs[${i}]`) as File;
      const uploadResult = await uploadToCloudinary(
        file,
        "product-documents",
        "raw"
      );
      if (uploadResult.success && uploadResult.result) {
        pdfLinks.push(uploadResult.result.secure_url);
      } else {
        return NextResponse.json(
          { error: "Failed to upload PDF", success: false },
          { status: 500 }
        );
      }
    }

    // Store auction data in Prisma
    const auction = await prisma.auction.create({
      data: {
        carRegistrationNo,
        place,
        description,
        brand,
        model,
        yearModel,
        kilometer,
        cylinderVolume,
        effect,
        color,
        gearType,
        operatingType,
        minimumPrice,
        fuel,
        descriptionCondition,
        auctionTime,
        equipment,
        images: imageLinks,
        documents: pdfLinks,
        sellerId: userId,
      },
    });

    // Return the created auction object as a response
    return NextResponse.json({ auction, success: true });
  } catch (error) {
    console.error("Error in auction creation: ", error);
    return NextResponse.json(
      { error: "An unexpected error occurred", success: false },
      { status: 500 }
    );
  }
}
