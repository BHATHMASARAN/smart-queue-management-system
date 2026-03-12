const router = require("express").Router();
const User = require("../models/User");

router.post("/register", async(req,res)=>{

const user = new User(req.body);
await user.save();

res.json("User Registered");

});

router.post("/login", async(req,res)=>{

const user = await User.findOne({
email:req.body.email,
password:req.body.password
});

if(!user){
return res.json("Invalid Login");
}

res.json(user);

});

module.exports = router;