import express from "express";
import cors from "cors";

const app = express();
app.use(express.json());
const PORT = process.env.PORT || 3000;

const users = [
  {
    id: 1,
    setup: "What did the fish say when it hit the wall?",
    punchline: "Dam.",
  },
  {
    id: 2,
    setup: "How do you make a tissue dance?",
    punchline: "You put a little boogie on it.",
  },
  {
    id: 3,
    setup: "What's Forrest Gump's password?",
    punchline: "1Forrest1",
  },
  {
    id: 4,
    setup: "What do you call a belt made out of watches?",
    punchline: "A waist of time.",
  },
  {
    id: 5,
    setup: "Why can't bicycles stand on their own?",
    punchline: "They are two tired",
  },
  {
    id: 6,
    setup: "What do you call a singing Laptop?",
    punchline: "A Dell",
  },
];

// get all jokes
app.get("/api/jokes", (req, res) => {
  res.send(jokes);
});

// get a joke by id
app.get("/api/jokes/:id", (req, res) => {
  const joke = jokes.find((ele) => ele.id == req.params.id);
  if (!joke) {
    return res.status(404).json({ message: "Not found" });
  }
  res.send(joke);
});

// create a new
app.post("/api/jokes", (req, res) => {
  const newJoke = {
    id: (jokes.length + 1).toString(),
    ...req.body,
  };
  jokes.push(newJoke);
  res.status(201).json(newJoke);
});

// update a joke
app.put("/api/jokes/:id", (req, res) => {
  const index = jokes.findIndex((ele) => ele.id == req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: "Not found" });
  }
  jokes[index] = {
    id: req.params.id,
    ...req.body,
  };
  res.status(200).json(jokes[index]);
});

// delete a joke
app.delete("/api/jokes/:id", (req, res) => {
  const index = jokes.findIndex((ele) => ele.id == req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: "Not found" });
  }
  const deletedJoke = jokes.splice(index, 1);
  res.json(deletedJoke[0]);
});

app.listen(PORT, () => {
  console.log(`App listening on port ${PORT}`);
});
