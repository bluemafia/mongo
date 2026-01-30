import express from "express";
import colors from "colors";
import dotenv from "dotenv";
import { ConnectDB } from "./db/connect.js";
import Contact from "./models/contact.js";

dotenv.config();
ConnectDB();

const app = express();

app.use(express.json());

app.get("/api/contact", async (req, res) => {
  const contact = await Contact.find();
  res.send(contact);
});

app.post("/api/contact", async (req, res) => {
  try {
    const { lastName, firstName, email, age } = req.body;

    const newContact = new Contact({
      lastName,
      firstName,
      email,
      age,
    });

    const savedContact = await newContact.save();

    res.status(201).json({
      success: true,
      message: "Contact created successfully",
      contact: savedContact,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Error creating contact",
      error: error.message,
    });
  }
});

app.get("/api/contact/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const contact = await Contact.findById(id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact not found",
      });
    }

    res.json({
      success: true,
      contact: contact,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Error fetching contact",
      error: error.message,
    });
  }
});

app.get("/api/contact/age/adults", async (req, res) => {
  try {
    const adults = await Contact.find({ age: { $gt: 18 } });

    res.json({
      success: true,
      message: `Found ${adults.length} contacts with age > 18`,
      contacts: adults,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Error fetching adult contacts",
      error: error.message,
    });
  }
});

app.get("/api/contact/filter/adults-with-ah", async (req, res) => {
  try {
    const contacts = await Contact.find({
      age: { $gt: 18 },
      $or: [
        { firstName: { $regex: "ah", $options: "i" } },
        { lastName: { $regex: "ah", $options: "i" } },
      ],
    });

    res.json({
      success: true,
      message: `Found ${contacts.length} adult contacts with "ah" in their name`,
      contacts: contacts,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Error fetching filtered contacts",
      error: error.message,
    });
  }
});

app.put("/api/contact/update/kefi", async (req, res) => {
  try {
    const result = await Contact.updateMany(
      { firstName: "Kefi Seif" },
      { $set: { firstName: "Kefi Anis", updatedAt: new Date() } }
    );

    res.json({
      success: true,
      message: `Updated ${result.modifiedCount} contact(s) from "Kefi Seif" to "Kefi Anis"`,
      modifiedCount: result.modifiedCount,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Error updating contact",
      error: error.message,
    });
  }
});

app.delete("/api/contact/age/under-five", async (req, res) => {
  try {
    const result = await Contact.deleteMany({ age: { $lt: 5 } });

    res.json({
      success: true,
      message: `Deleted ${result.deletedCount} contact(s) aged under 5`,
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Error deleting contacts",
      error: error.message,
    });
  }
});

app.get("/api/contacts/all", async (req, res) => {
  try {
    const contacts = await Contact.find();

    res.json({
      success: true,
      message: `Found ${contacts.length} total contacts`,
      totalContacts: contacts.length,
      contacts: contacts,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Error fetching all contacts",
      error: error.message,
    });
  }
});

const port = process.env.PORT || 9000;
app.listen(port, () => {
  console.log(
    `Server is listening on port ${port} in ${process.env.NODE_MODE} mode`.green
      .bold
  );
});
