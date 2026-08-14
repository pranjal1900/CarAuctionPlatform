export function bidConfirmationEmail(carDetails: any) {
  const { brand, images, carRegistrationNo, color, geartype, fuel, bidAmount } = carDetails;
  const url = images[0];

  return `
  <!DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Bid Confirmation</title>
    </head>
    <body style="font-family: Arial, sans-serif; color: #333; margin: 0; padding: 0;">
      <div style="max-width: 600px; margin: 0 auto; border: 1px solid #e0e0e0; padding: 20px;">
        <!-- Header -->
        <div style="text-align: center;">
          <h1 style="color: #FF003D;">Car Auction Platform</h1>
          <p>
            Your bid on the vehicle with registration number
            <strong style="color: red;">${carRegistrationNo}</strong> ${brand} has been registered!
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
        <div style="color: gray;">
          Your bid: ${bidAmount}
        </div>
        <!-- Auction Details -->
        <p style="text-align: center;">
          Worried about missing the auction end?
        </p>
        <p>
          We recommend our auto-bid feature. The system will automatically bid on your behalf in increments of $1,000 up to your maximum auto-bid amount. You can change your auto-bid at any time, but it cannot be set lower than your current bid.
        </p>

        <!-- Footer -->
        <p style="margin-top: 20px; text-align: center;">
          Please note that your bid is binding even if the minimum price is not reached. <br />
          <strong>If you have questions, contact your auction advisor by email.</strong>
        </p>
        <p style="text-align: center;">Best regards, <br /> Team <strong>Car Auction Platform</strong></p>
      </div>
    </body>
  </html>
  `;
}