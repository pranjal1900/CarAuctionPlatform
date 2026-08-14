export function auctionRegisteredSentToAdmin(carDetails: any) {
  const { brand, images, minimumPrice, carRegistrationNo, id, color, geartype, effect, fuel } = carDetails;
  const url = images[0];

  return `
  <!DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Auction Submitted for Review</title>
    </head>
    <body style="font-family: Arial, sans-serif; color: #333; margin: 0; padding: 0;">
      <div style="max-width: 600px; margin: 0 auto; border: 1px solid #e0e0e0; padding: 20px;">
        <!-- Header -->
        <div style="text-align: center;">
          <h1 style="color: #FF003D;">Car Auction Platform</h1>
          <h2>Thank you for choosing to sell with us!</h2>
          <p>
            Your auction for the vehicle with registration number
            <strong style="color: red;">${carRegistrationNo}</strong> ${brand} has been submitted for review,
            and has been assigned auction number:
            <strong style="color: red;">${id}</strong>.
          </p>
        </div>

        <!-- Car Image and Details -->
        <div style="text-align: center; margin: 20px 0;">
          <img src="${url}" alt="${brand}" style="width: 100%; max-width: 400px; border-radius: 8px;" />
          <h3 style="margin-top: 10px;">${brand}</h3>
          <p style="color: gray;">${color}</p>
          <p style="color: gray;">${geartype}</p>
          <p style="color: gray;">${fuel}</p>
        </div>

        <!-- Auction Details -->
        <p style="text-align: center;">
          We want to ensure the best possible outcome for your sale and therefore conduct a thorough auction review.
        </p>

        <p>
          We review photos, descriptions, translations and other details to help you achieve the highest possible bid for your vehicle.
          We will complete the review as quickly as possible and confirm once the auction has been approved and the car is listed for bidding.
        </p>

        <!-- Footer -->
        <p style="margin-top: 20px; text-align: center;">
          If you have any questions, contact your auction advisor by email. <br />
          <strong>Have a great day!</strong>
        </p>
        <p style="text-align: center;">Best regards, <br /> Team <strong>Car Auction Platform</strong></p>
      </div>
    </body>
  </html>
  `;
}