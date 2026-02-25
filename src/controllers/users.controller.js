const User = require("../models/User");

// Crear usuario
const createUser = async (req, res, next) => {
  try {
    const user = await User.create(req.body);

    res.status(201).json({
      success: true,
      data: user,
      message: "Usuario creado correctamente",
    });
  } catch (error) {
    next(error);
  }
};

// Listar usuarios
const getUsers = async (req, res, next) => {
  try {
    const users = await User.find();

    res.json({
      success: true,
      data: users,
      message: "Lista de usuarios",
    });
  } catch (error) {
    next(error);
  }
};

// Eliminar usuario
const deleteUser = async (req, res, next) => {
  try {
    await User.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      data: null,
      message: "Usuario eliminado",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { createUser, getUsers, deleteUser };
