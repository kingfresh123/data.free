import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

app.post("/verify", async (req, res) => {
    let { reference } = req.body;

    let result = await fetch("https://api.paystack.co/transaction/verify/" + reference, {
        method: "GET",
        headers: {
            Authorization: "Bearer YOUR_PAYSTACK_SECRET_KEY",
        }
    });

    let data = await result.json();
    res.json(data);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
