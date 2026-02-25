const express = require("express");
const connectDb = require("./config/db");
const cookieParser = require("cookie-parser");
const userRoute = require("./routes/userRoute");
require("dotenv").config();
const cors = require("cors");

const app = express();
connectDb();
// app.use(cors());

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  }),
);

// app.get("/", (req, res) => {
//   res.send("Welcome to backend");
// });
app.use("/api/user", userRoute);

app.listen(process.env.PORT, () => {
  console.log("Server is running on port 5000");
});
