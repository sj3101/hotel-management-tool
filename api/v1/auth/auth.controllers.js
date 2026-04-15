const bcrypt = require("bcryptjs");
const { User } = require("../../../models/usersSchema.js");

const signupController = async (req, res) => {
    try {
        const { email, password } = req.body;

        // if (!email || !password) {
        //     return res.status(400).json({ message: "Email and password are required" });
        // }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
            // res.status(400).json({
            //     success: false,
            //     message: "User already exists!",
            // });
            // return;
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            email,
            password: hashedPassword,
            runValidators: true,
        });

        // const salt = await bcrypt.genSalt(16);

        // const hash = await bcrypt.hash(password, salt);

        // const newUser = await User.insertOne({ email, password: hash });

        res.status(201).json({ message: "User created successfully", userId: newUser._id });
    
        // res.status(201).json({
        //     success: true,
        //     data: {
        //         user: newUser,
        //     },
        // });
    
    } 
    
    catch (err) {
        if (err.name === "ValidationError") {
            res.status(400);
            res.json({
                success: false,
                message: "Validation Failed! Please check you inputs. " + err.message,
            });
        } else if (err.name === "MongoServerError" && err.code === 11000) {
            res.status(400);
            res.json({
                success: false,
                message: "Some unique condition error. " + err.message,
            });
        } else {
            res.status(500);
            res.json({
                success: false,
                message: err.message,
            });
        }
    }

    // password --> hash (bcrypt)
    // user create in DB

};

const loginController = async (req, res) => {
    // {email, password}
    // password --> hash (match)
    // token
    //    --> {email, userId} + secret --> token
    // send token in cookie
    
    try{
        //find user and password
        const {email,password}= req.body;
        const user= await User.findOne({
            email:email,
        });

        if(!user){
            res.status(400).json({
                success: false,
                message: "Either email or password is invalid!",
            });
            return;
        }

        //
        // const salt = user.password.substring(0, 29);
        // const newHash = await bcrypt.hash(password, salt);
        // if (newHash === user.password) {
        //     console.log("yes");
        // } else {
        //     console.log("no");
        // }


        const isCorrect= await bcrypt.compare(password,user.password);
        if(!isCorrect){
            res.status(400).json({
                //401
                success:false,
                message: "Either email or password is incorrect", //incorrect password
            });
            return;
        }

        const jwt = require("jsonwebtoken");
        const token= jwt.sign({email: user.email,_id:user._id,},process.env.JWT_SECRET,{expiresIn: 24*60*60});

        res.cookie("authorization",token,{maxAge: 24* 60*60*1000, httpOnly:true, secure:true});
        res.status(200).json({
            success: true,
            data: {
                user: user,
            },
        });
    } 
    catch (err) {
        if (err.name === "ValidationError") {
            res.status(400);
            res.json({
                success: false,
                message: "Validation Failed! Please check you inputs. " + err.message,
            });
        } else if (err.name === "MongoServerError" && err.code === 11000) {
            res.status(400);
            res.json({
                success: false,
                message: "Some unique condition error. " + err.message,
            });
        } else {
            res.status(500);
            res.json({
                success: false,
                message: err.message,
            });
        }
    }
};

module.exports = { signupController, loginController };
