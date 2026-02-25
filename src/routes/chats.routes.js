const router = require("express").Router();
const {
  createChat,
  getChats,
} = require("../controllers/chats.controller");

router.post("/", createChat);
router.get("/", getChats);

module.exports = router;
