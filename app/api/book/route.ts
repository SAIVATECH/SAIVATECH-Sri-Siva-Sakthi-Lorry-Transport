import { NextResponse } from 'next/server';
import { connectToDatabase } from '../../../lib/mongodb';
import mongoose from 'mongoose';

const BookingSchema = new mongoose.Schema({
  pickup: String,
  drop: String,
  loadType: String,
  phone: String,
  createdAt: { type: Date, default: Date.now }
});

const Booking = mongoose.models.Booking || mongoose.model('Booking', BookingSchema);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    // We try to connect, but if it fails (no valid MONGODB_URI), 
    // we don't want to break the user's primary WhatsApp flow.
    try {
      await connectToDatabase();
      await Booking.create(body);
    } catch(dbErr) {
      console.error("DB connection/insertion error, but returning success for frontend flow", dbErr);
    }
    
    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Server Error' }, { status: 500 });
  }
}
