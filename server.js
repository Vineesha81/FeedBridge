const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();

app.use(cors());
app.use(express.json());

const SECRET = "feedbridge_secret";

// ================= ROOT (IMPORTANT TEST) =================
app.get("/", (req,res)=>{
    res.send("✅ FeedBridge Server Running");
});

// ================= DB =================
mongoose.connect("mongodb://127.0.0.1:27017/feedbridge")
.then(()=>console.log("✅ MongoDB Connected"))
.catch(err=>console.log("❌ DB Error:",err));

// ================= USER =================
const userSchema = new mongoose.Schema({
    name:String,
    email:String,
    phone:String,
    password:String,
    role:{type:String, default:"user"},
    otp:String,
    isVerified:{type:Boolean, default:false}
});

const User = mongoose.model("User", userSchema);

// ================= DONATION =================
const donationSchema = new mongoose.Schema({
    name:String,
    phone:String,
    food:String,
    quantity:Number,
    location:String,
    priority:String,
    status:{type:String, default:"Pending"}
},{timestamps:true});

const Donation = mongoose.model("Donation", donationSchema);

// ================= PASSWORD VALIDATION =================
function validatePassword(password){
    return /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/.test(password);
}

// ================= SEND OTP =================
app.post("/send-otp", async(req,res)=>{
    try{
        const { name, email, phone, password } = req.body;

        if(!phone){
            return res.status(400).json({msg:"Phone required"});
        }

        if(!validatePassword(password)){
            return res.status(400).json({
                msg:"Password must be 6+ chars with letters & numbers"
            });
        }

        const hashed = await bcrypt.hash(password,10);

        let user = await User.findOne({ phone });

        if(!user){
            user = new User({ name, email, phone, password: hashed });
        }else{
            user.name = name;
            user.email = email;
            user.password = hashed;
        }

        const otp = Math.floor(1000 + Math.random()*9000).toString();

        user.otp = otp;
        user.isVerified = false;

        await user.save();

        console.log("🔥 OTP:", otp);

        res.json({msg:"OTP sent"});

    }catch(err){
        console.log("❌ OTP Error:",err);
        res.status(500).json({msg:"Server error"});
    }
});

// ================= VERIFY OTP =================
app.post("/verify-otp", async(req,res)=>{
    try{
        const { phone, otp } = req.body;

        const user = await User.findOne({ phone });

        if(!user || user.otp !== otp){
            return res.status(400).json({msg:"Invalid OTP"});
        }

        user.otp = null;
        user.isVerified = true;

        await user.save();

        res.json({msg:"Registered successfully"});

    }catch(err){
        console.log(err);
        res.status(500).json({msg:"Error verifying OTP"});
    }
});

// ================= LOGIN =================
app.post("/login", async(req,res)=>{
    try{
        const { email, phone, password } = req.body;

        const user = await User.findOne({
            $or:[
                email ? {email}:null,
                phone ? {phone}:null
            ].filter(Boolean)
        });

        if(!user){
            return res.status(400).json({msg:"User not found"});
        }

        if(!user.isVerified){
            return res.status(400).json({msg:"Verify OTP first"});
        }

        const valid = await bcrypt.compare(password, user.password);

        if(!valid){
            return res.status(400).json({msg:"Wrong password"});
        }

        const token = jwt.sign({
            id:user._id,
            role:user.role
        }, SECRET);

        res.json({token, role:user.role});

    }catch(err){
        console.log(err);
        res.status(500).json({msg:"Login error"});
    }
});

// ================= DONATE =================
app.post("/donate", async(req,res)=>{
    try{
        const d = new Donation(req.body);
        await d.save();
        res.json({msg:"Donation saved"});
    }catch(err){
        res.status(500).json({msg:"Error saving donation"});
    }
});

// ================= GET DONATIONS =================
app.get("/donations", async(req,res)=>{
    try{
        const data = await Donation.find().sort({createdAt:-1});
        res.json(data);
    }catch(err){
        res.status(500).json({msg:"Error fetching"});
    }
});

// ================= UPDATE =================
app.put("/donation/:id", async(req,res)=>{
    await Donation.findByIdAndUpdate(req.params.id,{
        status:"Collected"
    });
    res.json({msg:"Updated"});
});

// ================= CLEAR USERS =================
app.get("/clear-users", async(req,res)=>{
    await User.deleteMany({});
    res.send("Users cleared");
});

// ================= SERVER =================
app.listen(5000, "0.0.0.0", ()=>{
    console.log("🚀 Server running on http://localhost:5000");
});
