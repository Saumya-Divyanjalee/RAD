import express, { Request, Response } from "express";
import cors from "cors";
import mongoose, { Schema, model } from "mongoose";

const app = express();

app.use(express.json());
app.use(cors());

mongoose
  .connect("mongodb://localhost:27017/customer_db_73")
  .then(() => console.log("DB connected..!"))
  .catch((err) => console.error("Fail to connect db", err));

interface Customer {
  name: string;
  age: number;
  isAdmin: boolean;
  email?: string;
}

const customerSchema = new Schema<Customer>({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  isAdmin: { type: Boolean, default: false },
  email: { type: String },
});

const CustomerModel = model<Customer>("Customer", customerSchema);

app.get("/api/v1/customer", async (_req: Request, res: Response) => {
  try {
    const customers = await CustomerModel.find();
    res.json({ message: "OK", data: customers });
  } catch (err) {
    res.status(500).json({ message: "Error fetching customers" });
  }
});

app.post("/api/v1/customer", async (req: Request, res: Response) => {
  try {
    const data = req.body;

    if (!data.name || !data.age) {
      //   cast return to void to satisfy TypeScript's strict return type
      res.status(400).json({ message: "Name and Age are required" });
      return;
    }

    const newCustomer = new CustomerModel({
      name: data.name,
      age: Number(data.age),
      isAdmin: data.isAdmin || false,
      email: data.email,
    });

    const savedCustomer = await newCustomer.save();
    res.status(201).json({ message: "Customer saved successfully", data: savedCustomer });
  } catch (err) {
    res.status(500).json({ message: "Error saving customer" });
  }
});

app.listen(5000, () => console.log("Server is running at port 5000"));