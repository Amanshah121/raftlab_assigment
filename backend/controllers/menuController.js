const Menu = require("../models/Menu");

exports.getMenu = async (req, res) => {
  const menu = await Menu.find();
  res.json(menu);
};

exports.createMenu = async (req, res) => {
  const menu = new Menu(req.body);
  await menu.save();
  res.json(menu);
};