const express = require("express");
const users = require("./MOCK_DATA.json");
const app = express();

const PORT = 3000;
app.get("/users", (req, res) => {
  const html = `
    <ul>
    ${users.map((user) => `<li>${user.first_name}</li>`).join("")}
    </ul>
    `;
  res.send(html);
});
app.get("/api/users", (req, res) => {
  return res.json(users);
});
app
  .route("/api/users/:id")
  .get((req, res) => {
    const id = Number(req.params.id);
    const results = users.find((item) => item.id === id);
    return res.json(results);
  })
  .patch((req, res) => {
    // Need to update the user with id
    return res.json("Pending");
  })
  .delete((req, res) => {
    // Need to delete the user with id
    return res.json("Pending");
  });

app.post("/api/users",(req,res)=>{
    // Need to add another user to the data
    return res.send("penindg")
})

app.listen(PORT, () => {
  console.log("server started running");
});
