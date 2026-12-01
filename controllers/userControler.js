import user from "../myModules/user.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

export function createUser(req,res){

const data = req.body

const hashpwd=bcrypt.hashSync(data.password, 10)//request එකේ තියෙන password එක hash කරලා save කරන්න

const obj = new user({ //password එක hash කරත් නැතත් Mongodb එකට data save කරන්න නම් අනිවාර්‍යෙන් schema එකෙන් සාදාගත් model එක හරහා instance එකක් සෑදිය යුතුය
    email:data.email,
    password:hashpwd,     
    firstName:data.firstName,
    lastName:data.lastName,
    role:data.role,
})
obj.save().then(()=>{res.json({message:"user created successfully"})})}

export function loginUser(req,res){

    const email=req.body.email
    const password=req.body.password

    user.find({email:email}).then(user=>{     //check  enterd email available from the user collections documents
        if(user[0]==null){ //show empty array when there is no email like that
            res.status(404).json({message:"User not found"})} //මෙතන status එක අනිවාර්‍යෙන් දාන්න. මොකද ඒ error massage එක අනුව තම්‍යි. toast එක වැඩ කරන්නෙ
        else{
            const obj=user[0] //show all deatails about enterd email when its available

            const isPwdCorrect=bcrypt.compareSync(password,obj.password)//check user enterd password is same as collection's stored password and give true or false or false 
            
            if(isPwdCorrect){

                const tokenBody={   //when password also correct create tokent to the user by relawant entered data
                    email:obj.email,
                    firstName:obj.firstName,
                    lastName:obj.lastName,
                    role:obj.role,
                    isMailVerified:obj.isMailVerified,
                    image:obj.Image}

                const token=jwt.sign(tokenBody, process.env.jwt, { expiresIn: "200h" })//encript the token body without password with key and give a token to user for next time login without password
                
                res.json({message:"login success", token:token, role:obj.role}) 
                
            }else{
                res.status(401).json({message:"password is incorrect"})   //මෙතන status එක අනිවාර්‍යෙන් දාන්න. මොකද ඒ error massage එක අනුව තම්‍යි. toast එක වැඩ කරන්නෙ
            }
        }    
    })}

    export function roles(req,res){
        if(req.user.role==null || req.user.role==null){   //content එක req.user එකට එල්ලුඅවට පස්සෙ බලනවා ඒකෙ role එක
        res.status(404).json({message:"Cant find your role"})
        return}                                             //code stop implement from here

        if(req.user.role=="cordinator"){
        res.json({message:"you are a cordinator"})
        return}

        res.json({message:"you are a "+req.user.role})}

    export function isAdmin(req) {     // check the tocken an dverify the admin and assign isAmin=true/false
    if (req.user == null) {
        return false;
    }
    if (req.user.role != "admin") {
        return false;
    }
    return true;
}    