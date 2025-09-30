# Professional Website - Contact Form Setup

This project includes a functional contact form that sends emails using Gmail SMTP through Netlify Functions.

## 🚀 Setup Instructions

### 1. Enable Gmail App Password

1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Turn on **2-Step Verification** if not already enabled
3. Under **App Passwords**, generate a new one for "Mail"
4. Copy the 16-character password (e.g., `abcd efgh ijkl mnop`)

### 2. Deploy to Netlify

1. Push your code to a Git repository (GitHub, GitLab, etc.)
2. Connect your repository to Netlify
3. In Netlify Dashboard → Site Settings → Environment Variables, add:
   ```
   GMAIL_USER = your-email@gmail.com
   GMAIL_PASS = <your-16-character-app-password>
   ```

### 3. Test the Contact Form

Once deployed, your contact form will:
- ✅ Send emails to your specified email address when someone submits the form
- ✅ Send automatic replies to visitors
- ✅ Include proper validation and error handling
- ✅ Show loading states during submission

## 📁 Project Structure

```
wetech/
├── netlify/
│   ├── functions/
│   │   └── send-email.js    # Serverless function for email sending
│   └── netlify.toml         # Netlify configuration
├── contact-us.html          # Updated contact form
├── package.json             # Dependencies (nodemailer)
└── README.md               # This file
```

## 🔧 Features

- **Secure**: Uses serverless functions (no client-side credentials)
- **Professional**: HTML email templates with company branding
- **Responsive**: Works on all devices
- **User-friendly**: Loading states, validation, and success messages
- **Reliable**: Error handling and fallback options

## 📧 Email Flow

1. **Visitor submits form** → Data sent to Netlify function
2. **Function sends email to business** → Notification with all form details
3. **Function sends auto-reply** → Professional response to visitor
4. **Visitor sees success message** → Confirmation in browser

## 🛠️ Technical Details

- **Backend**: Netlify Functions (serverless)
- **Email Service**: Gmail SMTP via Nodemailer
- **Frontend**: Vanilla JavaScript with form validation
- **Security**: CORS headers, input validation, environment variables

## 📞 Support

If you encounter any issues:
- Check Netlify function logs
- Verify environment variables are set correctly
- Ensure Gmail app password is valid
- Contact your development team for assistance

---

**Professional Website Template** | Modern Web Development & Digital Solutions
