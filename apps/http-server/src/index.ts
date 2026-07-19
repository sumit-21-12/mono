import express from "express";
import { client} from "@repo/db/client";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hi therenkkn you ");
})
app.post("/signup", async (req, res) => {
  try {
    const username = req.body.username;
    const password = req.body.password;
    console.log("Received:", { username, password });
    const user = await client.user.create({ data: { username, password } });
    res.json({ message: "Signup successful", id: user.id });
  } catch (err) {
    console.error("FULL ERROR:", err);
    res.status(500).json({ message: "Signup failed" });
  }
});
app.listen(3002);