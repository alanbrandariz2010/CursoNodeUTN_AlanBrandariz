const router = require("express").Router();
const {
  sendMessage,
  getMessagesByChat,
} = require("../controllers/messages.controller");

router.post("/", sendMessage);
router.get("/", getMessagesByChat);

module.exports = router;
