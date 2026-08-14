export const resetPasswordMail = (username: string, resetLink: string): string => {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reset Your Password</title>
  <style>
    body { font-family: Arial, sans-serif; background-color: #f9f9f9; color: #333; }
    .container { max-width: 600px; margin: 0 auto; background-color: #fff; padding: 20px; border: 1px solid #eaeaea; }
    .header { text-align: center; padding-bottom: 20px; }
    .header h1 { color: #FF003D; }
    .content { text-align: center; line-height: 1.5; }
    .btn { display: inline-block; margin-top: 24px; padding: 14px 32px; background-color: #FF003D; color: #fff; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 16px; }
    .footer { text-align: center; margin-top: 30px; color: #666; font-size: 13px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Car Auction Platform</h1>
    </div>
    <div class="content">
      <p>Hi, <strong>${username}</strong></p>
      <h2>Reset Your Password</h2>
      <p>We received a request to reset the password for your account. Click the button below to set a new password.</p>
      <p>This link is valid for <strong>1 hour</strong>.</p>
      <a href="${resetLink}" class="btn">Reset Password</a>
      <p style="margin-top: 24px; color: #888; font-size: 13px;">If you didn't request a password reset, you can safely ignore this email. Your password will not change.</p>
    </div>
    <div class="footer">
      <p>Have a great day!<br>The Car Auction Platform Team</p>
    </div>
  </div>
</body>
</html>`;
};
