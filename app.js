const express = require("express");
const client = require("./client");

const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", async (req, res) => {
  const cacheData = await client.get("todos");

  if (cacheData) {
    return res.json(JSON.parse(cacheData));
  }

  const data = await fetch("https://jsonplaceholder.typicode.com/todos");
  res.json(await data.json());
  await client.set("todos", JSON.stringify(await data.json()));
  await client.expire("todos", 10);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
