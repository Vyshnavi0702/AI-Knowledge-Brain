const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/ask", (req, res) => {
    const question = req.body.question.toLowerCase();

    let answer = "";

    if (question.includes("ai")) {
    answer = "AI is the simulation of human intelligence in machines like learning, reasoning, and problem-solving.";
} else if (question.includes("dsa")) {
    answer = "DSA stands for Data Structures and Algorithms, used to solve problems efficiently.";
} else if (question.includes("gate")) {
    answer = "GATE is a competitive exam for higher studies and jobs in India.";
} else if (question.includes("project")) {
    answer = "This is an AI Knowledge Brain that answers based on stored knowledge.";
} else {
    answer = "I am learning more every day 🚀";
}

    res.json({ answer });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});