const express = require("express");
const app = express();

app.use(express.json());

let state = {};

app.post("/chat", (req, res) => {
  const msg = req.body.message.toLowerCase();

  if (!state.symptom) {
    state.symptom = msg;

    if (msg.includes("chest") || msg.includes("breath")) {
      return res.json({
        reply: "This may be serious. Please visit emergency."
      });
    }

    return res.json({
      reply: "Please tell preferred appointment date."
    });
  }

  if (!state.date) {
    state.date = msg;
    return res.json({
      reply: "Please tell preferred time."
    });
  }

  if (!state.time) {
    state.time = msg;
    return res.json({
      reply: `✅ Appointment booked!
Symptom: ${state.symptom}
Date: ${state.date}
Time: ${state.time}`
    });
  }

  res.json({ reply: "Conversation completed." });
});

app.listen(4000, () => {
  console.log("Backend running on port 4000");
});
