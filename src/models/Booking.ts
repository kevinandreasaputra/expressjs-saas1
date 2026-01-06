import mongoose, { Schema, Document } from "mongoose";

export interface IBooking extends Document {
  user_id: mongoose.Types.ObjectId;
  service_id: mongoose.Types.ObjectId;
  booking_date: Date;
  status: "pending" | "completed" | "cancelled";
  price: number;
}

const BookingSchema: Schema = new Schema(
  {
    user_id: { type: Schema.Types.ObjectId, ref: "User", required: true },
    service_id: { type: Schema.Types.ObjectId, ref: "Service", required: true },
    booking_date: { type: Date, required: true },
    status: {
      type: String,
      enum: ["pending", "completed", "cancelled"],
      default: "pending",
    },
    price: { type: Number, required: true },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IBooking>("Booking", BookingSchema);
