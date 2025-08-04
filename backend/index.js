const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');

const app = express();
app.use(cors());
app.use(express.json());

function generateEmailFromPrompt(prompt) {
  return `Hello,\n\nThis email is generated based on your prompt: "${prompt}".\n\nBest regards,\nAI Email Sender`;
}

app.post('/generate-email', (req, res) => {
  const { prompt } = req.body;
  if (!prompt) return res.status(400).json({ error: 'Prompt required' });
  const generatedEmail = generateEmailFromPrompt(prompt);
  res.json({ email: generatedEmail });
});

app.post('/send-email', async (req, res) => {
  const { recipients, emailBody } = req.body;
  if (!recipients || !emailBody) return res.status(400).json({ error: 'Recipients and email body required' });

  let transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'your-email@gmail.com',  // replace with your email
      pass: 'your-app-password',     // replace with app password
    },
  });

  try {
    await transporter.sendMail({
      from: 'your-email@gmail.com',
      to: recipients.join(','),
      subject: 'AI Generated Email',
      text: emailBody,
    });
    res.json({ message: 'Email sent successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to send email', details: error.toString() });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


