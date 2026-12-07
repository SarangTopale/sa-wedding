# 📱 SMS Setup Guide - Twilio

## ⚡ Why SMS is Perfect for Your Wedding

- ✅ **Instant delivery** - SMS is ultra-reliable
- ✅ **Works everywhere** - No app needed
- ✅ **Super cheap** - ~$0.0075 per SMS (Twilio $15 free trial)
- ✅ **Easy setup** - Just 3 steps!

---

## **Step 1️⃣: Create Twilio Account (2 minutes)**

1. Go to: **https://www.twilio.com/try-twilio**
2. Click **"Sign Up"**
3. Fill in:
   - **Email:** Your email
   - **Password:** Create password
   - **Phone:** +917385410278 (verify via SMS/Call)
4. Click **"Continue"**

✅ **Done!** You'll get **$15 free credit**

---

## **Step 2️⃣: Get Your Twilio Credentials (3 minutes)**

After login, you'll see the **Dashboard**:

1. **Look for Account SID & Auth Token** on the right side
   - Save these somewhere safe
   
2. **Get a Phone Number:**
   - Click **"Explore"** → **"Messaging"** → **"Try it Out"**
   - Click **"Get a Twilio Number"**
   - Choose country: **India** 🇮🇳
   - Choose area code
   - Click **"Search"** then **"Buy"**
   
   OR just use this for testing: Use **+1234567890** (Twilio test number)

---

## **Step 3️⃣: Create `.env.local` File**

In your project folder: `C:\src\My Wedding Website\sa-wedding`

Create a file named `.env.local` and paste:

```
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your_auth_token_here
TWILIO_PHONE_NUMBER=+1234567890
```

**Replace with your actual values:**
- `TWILIO_ACCOUNT_SID` - From Twilio Dashboard (starts with AC)
- `TWILIO_AUTH_TOKEN` - From Twilio Dashboard (long random string)
- `TWILIO_PHONE_NUMBER` - Your Twilio number OR test number

---

## **Step 4️⃣: Restart Your Server**

```bash
npm run dev
```

---

## **✅ You're Done! Test It**

1. Go to: **http://localhost:3000**
2. Fill the RSVP form
3. Submit
4. **Check your SMS!** 📱 You'll get:

```
🎉 New RSVP!

👤 Name: Guest Name
📱 Phone: 9876543210
💭 Emotional: Answer
🎭 Mood: Answer
💌 Wishes: Their message
⏰ Time: 07/12/2026 01:35:47
```

---

## 💡 Free Trial Details

- **$15 free credits** 🎁
- Each SMS costs ~$0.0075
- **Enough for 2000+ SMSes!** 📊
- After free trial, pay-per-use

---

## 🧪 Test Number (For Free Testing)

If you want to test without buying a number:
1. Use Twilio's sandbox number (provided in Dashboard)
2. It's completely free to test
3. No credit card charges

---

## ⚠️ Troubleshooting

**SMS not sending?**
- ✅ Check `.env.local` has correct values
- ✅ Verify TWILIO_PHONE_NUMBER format (must include +)
- ✅ Restart server: `npm run dev`
- ✅ Check Twilio Dashboard → Logs for errors

**Need help?**
- Twilio Docs: https://www.twilio.com/docs/sms
- Dashboard: https://console.twilio.com/

---

## 🎯 That's It!

Your wedding RSVP will now send SMS notifications! 🎉

Questions? Just let me know! 💬
