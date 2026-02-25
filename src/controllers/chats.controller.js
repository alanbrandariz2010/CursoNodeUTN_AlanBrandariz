const Chat = require("../models/Chat");

// Crear chat
const createChat = async (req, res, next) => {
  try {
    const chat = await Chat.create(req.body);

    res.status(201).json({
      success: true,
      data: chat,
      message: "Chat creado correctamente",
    });
  } catch (error) {
    next(error);
  }
};

// Listar chats
const getChats = async (req, res, next) => {
  try {
    const chats = await Chat.find().populate("participants");

    res.json({
      success: true,
      data: chats,
      message: "Lista de chats",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { createChat, getChats };
