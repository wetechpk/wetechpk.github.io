import nodemailer from "nodemailer";

export const handler = async (event) => {
  // Handle CORS preflight request
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
      },
      body: "",
    };
  }

  // Only allow POST requests
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers: {
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({ error: "Method not allowed" }),
    };
  }

  try {
    const data = JSON.parse(event.body);

    // Validate required fields
    if (!data.name || !data.email || !data.message) {
      return {
        statusCode: 400,
        headers: {
          "Access-Control-Allow-Origin": "*",
        },
        body: JSON.stringify({ error: "Missing required fields" }),
      };
    }

    // Configure Gmail transporter
    let transporter = nodemailer.createTransporter({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS,
      },
    });

    // Email to WeTech Provider
    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: process.env.GMAIL_USER,
      subject: `New Contact Form Submission from ${data.name}`,
      html: `
        <h3>New Contact Form Submission</h3>
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Company:</strong> ${data.company || 'Not provided'}</p>
        <p><strong>Message:</strong></p>
        <p>${data.message.replace(/\n/g, '<br>')}</p>
        <hr>
        <p><em>Sent from WeTech Provider contact form</em></p>
      `,
      text: `
        New Contact Form Submission
        
        Name: ${data.name}
        Email: ${data.email}
        Company: ${data.company || 'Not provided'}
        Message: ${data.message}
        
        Sent from WeTech Provider contact form
      `,
    });

    // Auto-response to visitor
    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: data.email,
      subject: "Thank you for contacting WeTech Provider!",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Thank you for reaching out!</h2>
          <p>Hi ${data.name},</p>
          <p>Thank you for contacting <strong>WeTech Provider</strong>. We have received your message and will get back to you within 24 hours.</p>
          <p>Here's a summary of your inquiry:</p>
          <div style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0;">
            <p><strong>Name:</strong> ${data.name}</p>
            <p><strong>Email:</strong> ${data.email}</p>
            <p><strong>Company:</strong> ${data.company || 'Not provided'}</p>
            <p><strong>Message:</strong> ${data.message}</p>
          </div>
          <p>In the meantime, feel free to:</p>
          <ul>
            <li>Visit our website for more information about our services</li>
            <li>Check out our portfolio to see our recent work</li>
            <li>Follow us on social media for updates</li>
          </ul>
          <p>Best regards,<br>
          <strong>The WeTech Provider Team</strong></p>
          <hr style="margin: 30px 0;">
          <p style="font-size: 12px; color: #666;">
            WeTech Provider | Full Stack Web Development & Digital Marketing<br>
            Email: infowetechsolution@gmail.com | Phone: +923394041801
          </p>
        </div>
      `,
      text: `
        Thank you for reaching out!
        
        Hi ${data.name},
        
        Thank you for contacting WeTech Provider. We have received your message and will get back to you within 24 hours.
        
        Here's a summary of your inquiry:
        Name: ${data.name}
        Email: ${data.email}
        Company: ${data.company || 'Not provided'}
        Message: ${data.message}
        
        In the meantime, feel free to:
        - Visit our website for more information about our services
        - Check out our portfolio to see our recent work
        - Follow us on social media for updates
        
        Best regards,
        The WeTech Provider Team
        
        ---
        WeTech Provider | Full Stack Web Development & Digital Marketing
        Email: infowetechprovider@gmail.com | Phone: +923394041801
      `,
    });

    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({ 
        message: "Emails sent successfully!",
        success: true 
      }),
    };
  } catch (error) {
    console.error("Email error:", error);
    return {
      statusCode: 500,
      headers: {
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({ 
        error: "Failed to send email",
        details: error.message 
      }),
    };
  }
};
