const usermodel = require("../models/user-model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { generatetoken } = require("../utils/generatetoken");

module.exports.registerUser = async (req, res) => {
  try {
    const { fullname, password, email } = req.body;

    const user = await usermodel.findOne({ email });
    if (user)
      return res
        .status(401)
        .send("You already have an account. You can login.");

    bcrypt.genSalt(10, function (err, salt) {
      bcrypt.hash(password, salt, async function (err, hash) {
        if (err) return res.send(err.message);
        const newUser = await usermodel.create({
          email,
          password: hash,
          fullname,
        });
        const token = generatetoken(newUser);
        res.cookie("token", token);
        res.send("User created successfully");
      });
    });
  } catch (err) {
    res.send(err.message);
  }
};

module.exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await usermodel.findOne({ email });
    if (!user) return res.send("email or password is incorrect");

    bcrypt.compare(password, user.password, function (err, result) {
      if (err) return res.send(err.message);

      if (result) {
        const token = generatetoken(user);
        res.cookie("token", token);
        res.redirect("/shop");
      } else {
        res.send("email or password is incorrect");
      }
    });
  } catch (err) {
    res.send(err.message);
  }
};

module.exports.logout = function (req, res) {
  res.cookie("token", "");
  res.redirect("/");
}
