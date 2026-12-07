# 📱 WhatsApp RSVP Notifications Setup Guide

## ✅ **Quick Setup (2 Steps)**

### **Step 1: Get Free UltraMsg Account**

1. Visit: **https://ultramsg.com**
2. Click **"Sign Up"** (top right)
3. Create account with:
   - Email
   - Password
   - Your WhatsApp number

### **Step 2: Get Your API Credentials**

1. After login, go to **Dashboard**
2. Look for **"API Token"** - copy it
3. Look for **"Instance ID"** - copy it
4. Also note your **WhatsApp Number** (they give you)

---

## 🔧 **Configure in Your Project**

### Create `.env.local` File

1. Open project folder: `C:\src\My Wedding Website\sa-wedding\`
2. Create new file called: `.env.local`
3. Add these lines:

```
ULTRAMSG_API_TOKEN=your_api_token_here
ULTRAMSG_INSTANCE_ID=your_instance_id_here
```

4. Replace with your actual credentials from UltraMsg
5. **Save the file**

---

## 📋 **Update WhatsApp Number**

The API route file is at:
`app/api/rsvp/route.ts`

Find this line (around line 3):
```
const WHATSAPP_NUMBER = "917385410278";
```

Replace with your WhatsApp number:
```
const WHATSAPP_NUMBER = "91xxxxxxxxxx";  // Your number with country code
```

---

## ✨ **How It Works**

**When someone submits RSVP:**
1. ✍️ Guest fills form
2. 🎁 Clicks "Send Love"
3. 💌 Data sent to your WhatsApp instantly
4. 📊 Data also saved to Google Sheets
5. ✅ Guest sees "Thank You" message

**You receive on WhatsApp:**
```
🎉 New RSVP Submission!

👤 Name: [Guest Name]
📱 Phone: [Guest Phone]
💭 Who gets emotional? [Answer]
🎭 Wedding Mood: [Selection]
💌 Wishes: [Message]
💬 Advice: [Advice]
⏰ Time: [Timestamp]
```

---

## 🆓 **Is It Free?**

**UltraMsg Free Plan Includes:**
- ✅ 50 messages/month
- ✅ All features needed
- ✅ No credit card required

For more: Upgrade anytime

---

## 🚀 **Alternative - Easy Setup (No API)**

If you don't want to set up UltraMsg:
- Google Sheet integration already works ✅
- All data saved automatically ✅
- Just missing WhatsApp notifications

---

## ❓ **Need Help?**

1. **UltraMsg Not Working?**
   - Make sure WhatsApp number is verified
   - Restart the Next.js server: `npm run dev`

2. **Still Getting Errors?**
   - Check API token/instance ID are correct
   - Remove extra spaces in `.env.local`

3. **Can't Login to UltraMsg?**
   - Try password reset
   - Use Gmail/Google login option

---

## 📱 **Your Current Setup**

- Google Sheets: ✅ ACTIVE
- WhatsApp Notifications: ⏳ PENDING (Needs UltraMsg)
- RSVP Form: ✅ WORKING

---

**Once configured, all RSVP submissions will instantly appear on your WhatsApp! 🎉**
