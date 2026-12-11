require("dotenv").config();
const express = require("express");
const cors = require("cors");
const sql = require("./model/Pennywise.js");
const userRouter = require("./routes/user.js");
const app = express();
app.use(express.json());
app.use(cors({ origin: "*" }));
let port = process.env.PORT;
app.listen(port, () => {
  console.log(`App is listening on the port ${port}`);
});
app.post("/", async (req, res) => {
  let { name } = req.body;
  res.send(`Hi ${name}!`);
});
app.use("/api/users", userRouter);
