export function auctionEndedMinPriceNotAchieved(carDetails: any) {
  const { brand, images, carRegistrationNo, color, geartype, fuel } = carDetails;
  const url = images[0];

  return `
  <!DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Auction Ended - Minimum Price Not Reached</title>
    </head>
    <body style="font-family: Arial, sans-serif; color: #333; margin: 0; padding: 0;">
      <div style="max-width: 600px; margin: 0 auto; border: 1px solid #e0e0e0; padding: 20px;">
        <!-- Header -->
        <div style="text-align: center;">
          <h1 style="color: #FF003D;">Car Auction Platform</h1>
          <h2>Your auction ended below the minimum price!</h2>
          <p>
            The auction for vehicle with registration number
            <strong style="color: red;">${carRegistrationNo}</strong> ${brand} has now ended, and unfortunately your minimum price was not reached.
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
          Would you like to accept the highest bid anyway?
        </p>

        <p>
          You can now accept the highest bid even if the minimum price was not reached. Go to My Page and approve the bid — your auction advisor will then follow up with the buyer.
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