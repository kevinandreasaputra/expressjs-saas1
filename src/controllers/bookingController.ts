import { Request, Response } from "express";
import Booking from "../models/Booking";
import Service from "../models/Service";

export const createBooking = async (
  req: Request,
  res: Response
): Promise<any> => {
  try {
    const { service_id, booking_date } = req.body;
    const user_id = (req as any).user.id;

    const service = await Service.findById(service_id);
    if (!service)
      return res.status(404).json({
        message: "Service not found",
      });

    const newBooking = new Booking({
      user_id,
      service_id,
      booking_date,
      price: service.price,
      status: "pending",
    });

    await newBooking.save();

    res.status(201).json({
      status: "success",
      message: "Booking created successfully",
      data: newBooking,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error,
    });
  }
};

export const getMyBookings = async (
  req: Request,
  res: Response
): Promise<any> => {
  try {
    const user_id = (req as any).user.id;
    const bookings = await Booking.find({ user_id })
      .populate("service_id", "name image_url price")
      .sort({ createdAt: -1 });

    const formattedBookings = bookings.map((booking: any) => ({
      id: booking._id,
      service_name: booking.service_id
        ? booking.service_id.name
        : "Unknown Service",
      booking_date: booking.booking_date,
      status: booking.status,
      price: booking.price,
    }));

    res.status(200).json({
      status: "success",
      data: formattedBookings,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error,
    });
  }
};
