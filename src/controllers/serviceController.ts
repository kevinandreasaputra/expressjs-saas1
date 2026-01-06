import { Request, Response } from "express";
import Service from "../models/Service";

export const getAllServices = async (req: Request, res: Response) => {
    try {
        const services = await Service.find();
        res.status(200).json({
            status: "success",
            data: services
        });
    } catch (error) {
        res.status(500).json({
            message: 'Server Error', error
        })
    }
}