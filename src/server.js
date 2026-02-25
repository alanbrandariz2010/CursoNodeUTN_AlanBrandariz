require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { connectDB } = require("./db");

const usersRoutes = require("./routes/users.routes");
const chatsRoutes = require("./routes/chats.routes");
const messagesRoutes = require("./routes/messages.routes");
const { errorHandler } = require("./middlewares/errorHandler");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ success: true, data: null, message: "API OK" });
});

app.use("/users", usersRoutes);
app.use("/chats", chatsRoutes);
app.use("/messages", messagesRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 8082;

connectDB(process.env.MONGO_URI).then(() => {
  app.listen(PORT, () => console.log(`🚀 Server en http://localhost:${PORT}`));
});
