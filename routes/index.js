var express = require('express');
var router = express.Router();
const usermodel = require("./users");

/* GET home page. */
router.get('/', function(req, res) {
  res.render("index");
});

router.get('/create', async function(req, res){
  const createdUser = await usermodel.create({
    username: "Khalid",
    age: 26,
    name: "Khalid Malik"
  });
  res.send(createdUser);  // ✅ YEH CHANGE KARNA HAI
});

router.get('/alluser', async function(req, res){
  let alluser = await usermodel.findOne({username: "Khalid"})
  res.send(alluser)  
});
router.get('/find', async function(req, res){
  let find = await usermodel.find({username: "Khalid"})
  res.send(find)  
});
router.get('/delete', async function(req, res){
  let deleteuser = await usermodel.find({username: "Khalid"})
  res.send(deleteuser)  
});

module.exports = router;