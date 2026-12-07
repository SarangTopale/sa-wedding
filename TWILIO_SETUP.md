# 🎉 Twilio WhatsApp Setup Guide

## Step 1: Create Twilio Account (FREE!)

1. Go to: **https://www.twilio.com/try-twilio**
2. Click **"Sign Up"**
3. Fill in your details:
   - Email: Your email
   - Password: Create one
   - Phone: +917385410278 (your WhatsApp number)
4. Click **"Create Account"**
5. Verify your phone number via SMS or call

---

## Step 2: Get Your Credentials

Once logged in:

1. Go to **Console Dashboard** (https://console.twilio.com/)
2. Look for **Account Information** on the right side
3. Copy these values:
   - **ACCOUNT SID** (starts with AC...)
   - **AUTH TOKEN** (long random string)

---

## Step 3: Set Up WhatsApp Sender

1. In Twilio Dashboard, go to **Explore** → **Messaging** → **Try it Out**
2. Click on **WhatsApp**
3. Click **"Get Started"**
4. Follow the steps to:
   - Connect your WhatsApp Business Account OR
   - Use Twilio's sandbox number (for testing)

**For Testing:** Use the sandbox number Twilio gives you (format: `whatsapp:+1234567890`)

**For Production:** Connect your own WhatsApp Business Account

---

## Step 4: Create `.env.local` File

In your project root (`C:\src\My Wedding Website\sa-wedding`), create a file called `.env.local`:

```
TWILIO_ACCOUNT_SID=your_account_sid_here
TWILIO_AUTH_TOKEN=your_auth_token_here
TWILIO_WHATSAPP_NUMBER=whatsapp:+1234567890
```

Replace:
- `your_account_sid_here` → Your Account SID from Step 2
- `your_auth_token_here` → Your Auth Token from Step 2
- `whatsapp:+1234567890` → The WhatsApp number Twilio gave you

---

## Step 5: Install Twilio Client (Optional)

If you want to test manually, install Twilio in your project:

```bash
npm install twilio
```

---

## Step 6: Restart Your Server

```bash
npm run dev
```

---

## ✅ You're Done!

When guests submit RSVP, you'll instantly get WhatsApp messages at **+917385410278** with:
- Guest name
- Phone number
- Their answers to wedding questions
- Timestamp

---

## 🧪 Test It

1. Go to: **http://localhost:3000**
2. Fill the form with test data
3. Submit
4. Check your WhatsApp! 📱

---

## 💡 Free Tier Benefits

- **$15 free credits** (usually lasts ~30-60 days depending on usage)
- After free credits, pay-per-use ($0.0075 per message approx)
- Very affordable for a wedding! 💰

---

## ⚠️ Troubleshooting

If messages don't send:
1. Check `.env.local` has correct values
2. Verify TWILIO_WHATSAPP_NUMBER format includes `whatsapp:`
3. Check Twilio logs: Console → Logs → Message Logs
4. Make sure your Twilio account has WhatsApp enabled

Need help? Check Twilio docs: https://www.twilio.com/docs/whatsapp
