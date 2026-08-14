export const welcomemail = (username: string): string => {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to Car Auction Platform</title>
  <style>
    body { font-family: Arial, sans-serif; background-color: #f9f9f9; color: #333; }
    .container { max-width: 600px; margin: 0 auto; background-color: #fff; padding: 20px; border: 1px solid #eaeaea; }
    .header { text-align: center; padding-bottom: 20px; }
    .header h1 { color: #FF003D; }
    .content { text-align: center; line-height: 1.5; }
    .content h2 { color: #333; }
    .advisor { margin-top: 20px; text-align: center; }
    .advisor img { border-radius: 50%; }
    .footer { text-align: center; margin-top: 20px; color: #666; }
    a { color: #FF003D; text-decoration: none; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Car Auction Platform</h1>
    </div>
    <div class="content">
      <p>Hi, <strong>${username}</strong></p>
      <h2>Welcome to Car Auction Platform!</h2>
      <p>Your account <strong>${username}</strong> is now active and you have access to all member features!</p>
      <p>Sell your car for free. If the agreed minimum price is not reached, you don't have to sell. You pay nothing, no matter what!</p>
    </div>
    <div class="advisor">
      <p>Your sales advisor is</p>
      <img src="https://via.placeholder.com/100" alt="Advisor" width="100" height="100" />
      <p><strong>Name:</strong> Anne<br>
      <strong>Email:</strong> support@carauction.com</p>
    </div>
    <div class="footer">
      <p>Have a great day!</p>
      <p>Best regards,<br>The Car Auction Platform Team</p>
    </div>
  </div>
</body>
</html>`;
};