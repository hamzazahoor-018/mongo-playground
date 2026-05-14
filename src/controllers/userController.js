const User = require("../models/User");

exports.createUser = async (req, res) => {
  const user = await User.create({
    name: req.body.name,
    email: req.body.email,
  });

  res.status(201).json({ success: true, data: user });
};

exports.getUsers = async (req, res) => {
  const users = await User.find().sort({ _id: -1 });
  res.json({ success: true, count: users.length, data: users });
};