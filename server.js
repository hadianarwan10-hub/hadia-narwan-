 const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const users = [];
const blogs = [];

app.get("/", (req, res) => {
  res.send("Backend server is running!");
});

app.post("/api/register", (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Please provide name, email, and password." });
  }

  const existingUser = users.find((u) => u.email === email);
  if (existingUser) {
    return res.status(400).json({ message: "Email already registered." });
  }

  const newUser = { id: users.length + 1, name, email, password };
  users.push(newUser);

  res.status(201).json({
    message: "User registered successfully!",
    user: { id: newUser.id, name: newUser.name, email: newUser.email }
  });
});

app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) {
    return res.status(401).json({ message: "Invalid email or password." });
  }

  res.json({
    message: "Login successful!",
    user: { id: user.id, name: user.name, email: user.email }
  });
});

app.post("/api/blogs", (req, res) => {
  const { title, content, author } = req.body;

  if (!title || !content) {
    return res.status(400).json({ message: "Please provide blog title and content." });
  }

  const newBlog = {
    id: blogs.length + 1,
    title,
    content,
    author: author || "Anonymous",
    createdAt: new Date().toISOString()
  };

  blogs.push(newBlog);
  res.status(201).json({ message: "Blog created successfully!", blog: newBlog });
});

app.get("/api/blogs", (req, res) => {
  res.json(blogs);
});

app.listen(PORT, () => {
  console.log('Server is running on http://localhost:${PORT}');
});