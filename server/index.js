const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const RegisterEmployee = require("./models/Employeemodel");
const jwt = require("jsonwebtoken");
const middleware = require("./middleware");
const cors = require("cors")

const app = express();

const port = process.env.PORT || 6000;
const mongodb = process.env.MONGO_URI;

app.get("/", (req, res) => {
  res.send("working");
});

app.use(express.json());
app.use(cors({origin:"*"}))

mongoose
  .connect(mongodb)
  .then(() => {
    console.log("connected to mongodb");
    app.listen(port, () => {
      console.log(`server is running on port : ${port}`);
    });
  })
  .catch((err) => {
    console.log("err", err);
  });

app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: "credentials are missing" });
  }
  let exist = await RegisterEmployee.findOne({ email });
  if (exist) {
    return res.status(400).json({ error: "Employee already exists" });
  }
  try {
    const Employee = new RegisterEmployee({ name, email, password });
    await Employee.save();
    return res.status(200).json(Employee);
  } catch (error) {
    return res.status(500).json({ error: " Internal server error" });
  }
});

app.get("/get", async (req, res) => {
  try {
    const AllEmployees = await RegisterEmployee.find();
    return res.status(200).json(AllEmployees);
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    let exist = await RegisterEmployee.findOne({ email });
    if (!exist) {
      return res.status(400).json({ error: "Employee not found" });
    }
    if (exist.password !== password) {
      return res.status(400).json({ error: "Invalid password" });
    }
    let payload = {
      employee: {
        id: exist.id,
      },
    };
    jwt.sign(payload, "jwtSecret", { expiresIn: 3600000 }, (err, token) => {
      if (err) throw err;
      return res.json({ token });
    });
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
});

app.get("/myprofile", middleware, async (req, res) => {
  try {
    let exist = await RegisterEmployee.findById(req.employee.id);
    if (!exist) {
      return res.status(400).json({ error: "employee not found" });
    }
    res.json(exist);
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
});
