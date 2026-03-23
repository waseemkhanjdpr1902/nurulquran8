import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

export async function POST(req: NextRequest) {
  const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret || keyId === "rzp_test_your-key-here") {
    return NextResponse.json({ error: "Payment gateway not configured. Add Razorpay keys to environment variables." }, { status: 500 });
  }
  try {
    const { amount, currency = "INR", notes } = await req.json();
    if (!amount || Number(amount) < 1) return NextResponse.json({ error: "Minimum ₹1" }, { status: 400 });
    const res = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString("base64")}` },
      body: JSON.stringify({ amount: Math.round(Number(amount) * 100), currency, receipt: `nr_${Date.now()}`, notes }),
    });
    if (!res.ok) throw new Error("Razorpay order failed");
    const order = await res.json();
    return NextResponse.json({ order, keyId });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keySecret) return NextResponse.json({ error: "Not configured" }, { status: 500 });
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = await req.json();
    const expected = crypto.createHmac("sha256", keySecret).update(`${razorpay_order_id}|${razorpay_payment_id}`).digest("hex");
    if (expected !== razorpay_signature) return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    return NextResponse.json({ success: true });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
