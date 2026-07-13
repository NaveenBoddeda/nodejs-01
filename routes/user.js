const express = require("express");
const {
  getAllUsers,
  getUserById,
  updateUserByID,
  delteUserById,
  createUser,
} = require("../controllers/user");
const router = express.Router();

router.route("/").get(getAllUsers).post(createUser);
router
  .route("/:id")
  .get(getUserById)
  .patch(updateUserByID)
  .delete(delteUserById);

module.exports = router;
