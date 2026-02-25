const Message = require("../models/Message");

// Enviar mensaje
const sendMessage = async (req, res, next) => {
  try {
    const { text, chat, user } = req.body;

    if (!text || !chat || !user) {
      return res.status(400).json({
        success: false,
        data: null,
        message: "Faltan campos obligatorios: text, chat, user",
      });
    }

    const message = await Message.create({ text, chat, user });

    res.status(201).json({
      success: true,
      data: message,
      message: "Mensaje enviado correctamente",
    });
  } catch (error) {
    next(error);
  }
};

// Traer historial por chatId
const getMessagesByChat = async (req, res, next) => {
  try {
    const { chatId } = req.query;

    if (!chatId) {
      return res.status(400).json({
        success: false,
        data: null,
        message: "Falta chatId en query (ej: /messages?chatId=...)",
      });
    }

    const messages = await Message.find({ chat: chatId })
      .populate("user", "name email")
      .populate("chat", "name")
      .sort({ createdAt: 1 });

    res.json({
      success: true,
      data: messages,
      message: "Historial de mensajes",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { sendMessage, getMessagesByChat };
