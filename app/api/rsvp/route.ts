import { NextResponse } from "next/server";

const YOUR_PHONE_NUMBER = "+917385410278"; // Your phone number for SMS
const TWILIO_ACCOUNT_SID = process.env.TWILIO_ACCOUNT_SID;
const TWILIO_AUTH_TOKEN = process.env.TWILIO_AUTH_TOKEN;
const TWILIO_PHONE_NUMBER = process.env.TWILIO_PHONE_NUMBER; // Twilio SMS sender number

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // ✅ IST timestamp in DD/MM/YYYY + HH:mm:ss
    const timestamp = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });

    const dataWithTimestamp = {
      ...body,
      timestamp,
    };

    // Send to Google Sheet
    const sheetResponse = await fetch(
      "https://script.google.com/macros/s/AKfycbwmqaw4zj8LuR4BfPBNwsGOSJ4erSZbmeWr61xbiCTz4YibkEKIdkcN2x1Z4XhPrzgn/exec",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dataWithTimestamp),
      }
    );

    const sheetData = await sheetResponse.json();

    // Send SMS notification via Twilio
    if (TWILIO_ACCOUNT_SID && TWILIO_AUTH_TOKEN && TWILIO_PHONE_NUMBER) {
      const smsMessage = `🎉 New RSVP!\n\n👤 Name: ${body.name}\n📱 Phone: ${body.phone}\n💭 Emotional: ${body.emotional}\n🎭 Mood: ${body.mood}\n💌 Wishes: ${body.wishes}\n⏰ Time: ${timestamp}`;

      const auth = Buffer.from(
        `${TWILIO_ACCOUNT_SID}:${TWILIO_AUTH_TOKEN}`
      ).toString("base64");

      await fetch("https://api.twilio.com/2010-04-01/Accounts/" + TWILIO_ACCOUNT_SID + "/Messages.json", {
        method: "POST",
        headers: {
          Authorization: `Basic ${auth}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          From: TWILIO_PHONE_NUMBER,
          To: YOUR_PHONE_NUMBER,
          Body: smsMessage,
        }).toString(),
      }).catch(err => console.log("SMS notification failed:", err));
    }

    return NextResponse.json(sheetData);

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}