import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import mongoose from 'mongoose';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/bryan-portfolio', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Contact Schema
const contactSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  service: String,
  message: String,
  createdAt: { type: Date, default: Date.now }
});

const Contact = mongoose.model('Contact', contactSchema);

// Email Configuration
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER || 'bryanomondi27@gmail.com',
    pass: process.env.EMAIL_PASSWORD || process.env.EMAIL_APP_PASSWORD
  }
});

// Routes

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server running' });
});

// Contact Form Submission
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, service, message } = req.body;

    // Validation
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Save to database
    const contact = new Contact({
      name,
      email,
      phone,
      service,
      message
    });

    await contact.save();

    // Send email to Bryan
    const adminEmail = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: 'bryanomondi27@gmail.com',
      subject: `New Portfolio Inquiry from ${name}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
        <p><strong>Service Interested:</strong> ${service || 'Not specified'}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
        <hr>
        <p>Received at: ${new Date().toLocaleString()}</p>
      `
    });

    // Send confirmation email to user
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Thank you for reaching out - Bryan Omondi',
      html: `
        <h2>Thank You, ${name}</h2>
        <p>I've received your message and will get back to you within 24 hours.</p>
        <p>In the meantime, feel free to reach out directly:</p>
        <p>📞 +254 713 660 583</p>
        <p>📧 bryanomondi27@gmail.com</p>
        <p>Best regards,<br>Bryan Omondi</p>
      `
    });

    res.status(201).json({
      success: true,
      message: 'Message sent successfully. Check your email for confirmation.',
      contactId: contact._id
    });

  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      error: 'Failed to send message. Please try again or contact directly.'
    });
  }
});

// Get All Contacts (Admin)
app.get('/api/contacts', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch contacts' });
  }
});

// Get Contact By ID
app.get('/api/contacts/:id', async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) return res.status(404).json({ error: 'Contact not found' });
    res.json(contact);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch contact' });
  }
});

// Delete Contact
app.delete('/api/contacts/:id', async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Contact deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete contact' });
  }
});

// Analytics Route
app.get('/api/analytics', async (req, res) => {
  try {
    const totalContacts = await Contact.countDocuments();
    const contactsByService = await Contact.aggregate([
      { $group: { _id: '$service', count: { $sum: 1 } } }
    ]);
    const lastWeekContacts = await Contact.countDocuments({
      createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
    });

    res.json({
      totalContacts,
      lastWeekContacts,
      contactsByService,
      averagePerDay: (totalContacts / 30).toFixed(1)
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
});

// Test Email Route (for development)
app.post('/api/test-email', async (req, res) => {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: 'Test Email - Portfolio Server Working',
      html: '<h2>Your portfolio backend is working! ✓</h2>'
    });
    res.json({ success: true, message: 'Test email sent' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to send test email' });
  }
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error Handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📧 Email service: ${process.env.EMAIL_USER}`);
  console.log(`📊 Database: Connected`);
});
