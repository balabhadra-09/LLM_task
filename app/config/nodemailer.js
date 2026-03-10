// const axios = require("axios");
// const FormData = require("form-data");  
// const fs = require("fs");
// const crypto = require("crypto");
// const { error } = require("console");
// require("dotenv").config();

// const sendEmail = async (
//   recipient,
//   recipientName,
//   subject,
//   htmlBody,
//   attachmentPath
// ) => {
//   // Basic validation for required parameters
//   if (!recipient || !recipientName || !subject || !htmlBody) {
//     throw new Error(
//       "All parameters (recipient, recipientName, subject, htmlBody) are required."
//     );
//   }

//   const url = process.env.EMAIL_API_URL;
//   if (!url) {
//     throw new Error("EMAIL_API_URL is not defined in environment variables.");
//   }

//   const emailHash = crypto
//     .createHash("sha256")
//     .update(`${subject}||${recipient}||${recipientName}||${htmlBody}`)
//     .digest("hex");

//   // Create a form data object
//   const formData = new FormData();
//   formData.append("email_hash", emailHash);
//   formData.append("subject", subject);
//   formData.append("recipient", recipient);
//   formData.append("recipient_name", recipientName);
//   formData.append("htmlbody", htmlBody);

//   // Attach the certificate if provided
//   try { 
//     // Send email with attachment using multipart/form-data
//     const response = await axios.post(url, formData, {
//       headers: {
//         ...formData.getHeaders(), // Automatically set headers for form-data
//         Authorization: process.env.EMAIL_API_AUTH,
//       },
//       maxContentLength: Infinity,
//       maxBodyLength: Infinity,
//     });
//     console.log("Email sent with attachment:", response.data);
//     return response.data;
//   } catch (error) {
//     console.log("Error sending email with attachment:", error.message);
//     throw error;
//   }
// };

// module.exports = sendEmail;


const sendEmail = async (
  recipient,
  recipientName,
  subject,
  htmlBody,
  attachmentPath = null
) => {
  try {
    // Basic validation
    if (!recipient || !recipientName || !subject || !htmlBody) {
      throw new Error('All 4 parameters (recipient, recipientName, subject, htmlBody) are required.');
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(recipient)) {
      throw new Error('Invalid email format for recipient.');
    }

    // Import nodemailer
    const nodemailer = require('nodemailer');
    
    
    // Correct method name in v7.x is createTransport (not createTransporter)
    if (typeof nodemailer.createTransport !== 'function') {
      throw new Error('createTransport method not found in nodemailer object');
    }

   
    
    // Create transporter using correct method name
    const transporter = nodemailer.createTransport({
      host: 'smtpout.secureserver.net',
      port: 465,
      secure: true,
      auth: {
        user: 'support@aurafxtrade.com',
        pass: 'Aurafx@1996'
      },
      tls: {
        rejectUnauthorized: false
      },
      // Force sender email
      from: 'support@aurafxtrade.com'
    });

    

    // Email configuration with explicit sender
    const mailOptions = {
      from: '"AuraFX Trade Support" <support@aurafxtrade.com>', // Explicit sender
      to: `${recipientName} <${recipient}>`,
      subject: subject,
      html: htmlBody,
      text: htmlBody.replace(/<[^>]*>/g, ''),
      replyTo: 'support@aurafxtrade.com',
      // Additional headers to ensure sender
      headers: {
        'X-Sender': 'support@aurafxtrade.com',
        'Return-Path': 'support@aurafxtrade.com'
      }
    };

    // Add attachment if provided
    if (attachmentPath) {
      const fs = require('fs');
      if (fs.existsSync(attachmentPath)) {
        const fileName = attachmentPath.split('/').pop() || 'attachment';
        mailOptions.attachments = [{
          filename: fileName,
          path: attachmentPath
        }];
     
      }
    }

    
    
    // Send email
    const info = await transporter.sendMail(mailOptions);
    
 

    return {
      success: true,
      messageId: info.messageId,
      recipient,
      subject
    };

  } catch (error) {
    console.error('❌ Email sending failed:', {
      recipient: recipient || 'unknown',
      subject: subject || 'unknown',
      error: error.message
    });

    return {
      success: false,
      error: error.message,
      recipient,
      subject
    };
  }
};

module.exports = sendEmail;