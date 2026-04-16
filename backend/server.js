const express = require("express");
const cors = require("cors");
const { spawn } = require("child_process");

const app = express();

app.use(cors({
    origin: "http://localhost:3000"
}));
app.use(express.json());

app.post("/predict", (req, res) => {
    console.log("👉 Request received");

    const { irradiation, temp, moduleTemp, hour } = req.body;

    const pythonPath = "C:/Users/ram20/OneDrive/Desktop/ml/.venv/Scripts/python.exe";

    console.log("👉 Starting Python process...");

    const py = spawn(pythonPath, [
        "predict.py",
        irradiation,
        temp,
        moduleTemp,
        hour
    ]);

    let result = "";

    py.stdout.on("data", (data) => {
        result += data.toString();
    });

    py.stderr.on("data", (data) => {
        console.error("❌ Python error:", data.toString());
    });

    py.on("close", (code) => {
    console.log("👉 Python finished");
    console.log("✅ Output:", result);

    if (!result) {
        return res.status(500).send("No output from Python");
    }

    const value = parseFloat(result.trim());

    // ✅ Convert W → kW
    const valueInKW = value / 1000;

    // ✅ Format to 2 decimal places
    const formatted = valueInKW.toFixed(2);

    // ✅ Add unit
    const output = `${formatted} kW`;

    res.json({ prediction: output });
});
});

app.listen(5000, () => console.log("Server running on port 5000"));