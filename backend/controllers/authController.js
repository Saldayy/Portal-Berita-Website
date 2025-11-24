const bcrypt = require("bcrypt");
const User = require("../models/userModel");

exports.login = (req, res) => {
  const { email, password } = req.body;

  User.getUserByEmail(email, (err, results) => {
    if (err) return res.status(500).send(err);
    if (results.length === 0) {
      return res.status(401).json({ message: "Email tidak ditemukan" });
    }

    const user = results[0];

    bcrypt.compare(password, user.password, (err, isMatch) => {
      if (err) return res.status(500).send(err);
      if (!isMatch) {
        return res.status(401).json({ message: "Password salah" });
      }

      res.json({
        message: "Login berhasil",
        user: { id: user.id, email: user.email },
      });
    });
  });
};
