const User = require("../models/user");

async function getAllUsers(req, res) {
  const allUsers = await User.find({});
  return res.json(allUsers);
}

async function getUserById(req, res) {
  const results = await User.findById(req.params.id);
  if (!results) {
    res.status(404).json({ error: "user not found" });
  }
  return res.json(results);
}
async function updateUserByID(req, res) {
  const id = req.params.id;
  const body = req.body;

  // using mongoose db
  const result = await User.findByIdAndUpdate(id, {
    firstName: body.first_name,
    lastName: body.last_name,
  });

  res.json({
    message: "User updated successfully",
    user: result,
  });
}

async function delteUserById(req, res) {
  const id = req.params.id;

  const results = await User.findByIdAndDelete(id);
  return res.status(200).json({ message: "User deleted succssfully" });
}

async function createUser(req, res) {
  const body = req.body;
  if (!body.first_name || !body.last_name || !body.gender || !body.email) {
    return res.status(400).json({ message: "All fields are required." });
  }
  const result = await User.create({
    firstName: body.first_name,
    lastName: body.last_name,
    email: body.email,
    gender: body.gender,
    jobTitle: body.job_title,
  });
  console.log("result", result);
  // Need to add another user to the data
  return res.send({ status: "Success", id: result._id });
}

module.exports = { getAllUsers, getUserById, updateUserByID, delteUserById,createUser };
