const express = require("express");
const path = require("path");

const app = express();
const PORT = 4000;

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));

// Serve static files (CSS, JS, images)
app.use(express.static(path.join(__dirname, "public")));

// Set EJS as template engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ✅ Homepage route – success is null by default
app.get("/", (req, res) => {
  res.render("index", { success: null });
});

// ✅ POST Contact
app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;

  // Print to terminal instead of saving to file
  console.log("📩 New Contact Form Submission:");
  console.log(`Name: ${name}`);
  console.log(`Email: ${email}`);
  console.log(`Message: ${message}`);
  console.log("-----------------------------");

  // Pass success message back to frontend
  res.render("index", {
    success: `✅ Thank you ${name}, your message has been received!`,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
