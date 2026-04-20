const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());
let user_data = [];
app.post('/login', (req, res) => {
const newuser = {
emailid: req.body.emailid, password: req.body.password, address: req.body.address
};
user_data.push(newuser);
res.json(newuser);
});
app.get('/users', (req, res) => {
res.json(user_data);
});
app.listen(5000, () => console.log("Server running on port 5000"));