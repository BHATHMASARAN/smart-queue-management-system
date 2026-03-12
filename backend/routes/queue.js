const router = require("express").Router();
const Queue = require("../models/Queue");


// Take Token
router.post("/token", async (req,res)=>{

try{

const count = await Queue.countDocuments();

const token = new Queue({

tokenNumber: count + 1,
userId: req.body.userId,
status: "waiting"

});

await token.save();

res.json(token);

}catch(err){

res.status(500).json(err);

}

});


// Get Queue List
router.get("/", async (req,res)=>{

try{

const queue = await Queue.find();

res.json(queue);

}catch(err){

res.status(500).json(err);

}

});


// Call Next Token (Admin)
router.post("/next", async (req,res)=>{

try{

const nextToken = await Queue.findOneAndUpdate(

{status:"waiting"},
{status:"done"}

);

res.json("Next Token Called");

}catch(err){

res.status(500).json(err);

}

});

module.exports = router;
router.post("/clear", async(req,res)=>{

await Queue.deleteMany({})

res.json("Queue Cleared")

})
router.post("/clear", async (req, res) => {

  try {

    await Queue.deleteMany({})

    res.json({ message: "Queue restarted successfully" })

  } catch (err) {

    res.status(500).json({ error: err.message })

  }

})