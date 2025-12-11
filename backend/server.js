const express = require('express');
const app = express();
const mongoose = require('mongoose');
const cors =require('cors')

const port = 4000;
const MONGO_DB_URL ='mongodb://localhost:27017/weather';

app.use(cors())
app.use(express.urlencoded({extended:true}))
app.use(express.json())

mongoose.connect(MONGO_DB_URL)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch(err => {
    console.error("MongoDB connection error:", err);
  });

app.listen(port,()=>{
    console.log(`server is running at port ${port}`)
})

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },   // changed Number → String
  password: { type: String, required: true },
  role: { type: String, required: true }
});

const User = mongoose.model('User',UserSchema);
app.get('/',(req,res)=>{
    res.send("hello from server")
})


// Login using GET
// Example request: http://localhost:4000/login?email=test@test.com&password=12345
app.get("/login", async (req, res) => {
  const { email, password } = req.query; // get data from URL

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ error: "User not found" });
    }
    if (user.password !== password) {
      return res.status(400).json({ error: "Invalid password" });
    }

    res.json({
      message: "Login successful",
      user: {
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: "Error logging in" });
  }
});

app.post('/signup',async(req,res)=>{
      console.log(req.body);
    const {name,email,phone,password,role} = req.body;
    try{
        const newuser = new User({name,email,phone,password,role});
        await newuser.save();
        res.status(201).send({message:"User registered successfully"});
    }catch(error){
        console.error("Signup error:", error);
        res.status(500).send({error:"Error registering user"});
    }
})