import product from "../myModules/product.js";
import { isAdmin } from "./userControler.js";


export function createProduct(req,res){
   
   try{
    if(!isAdmin(req)){     //call the isAdmin function from the userControler.js file
        res.status(403).json({message:"only admin can create products"})
    
        return}

    const pro=new product(req.body)

    pro.save().then(()=>{res.json({message:"product added successfully"})})}  //then is a promise use to if promise happend succsesfuly

    catch(error){
            res.status(500).json({message:"Error creating product",error:error.message})}
           
    }   

export function getAllProducts(req,res){
    
    try{
    if(isAdmin(req)){                    //call the isAdmin function from the userControler.js file
        product.find().then((products)=>{res.json(products)})
        
        .catch((error)=>{     //.catch is a promise use to if promise happend unsuccsesfuly
        res.status(500).json({message:"Error getting products",error:error.message})
        res.status(500).json({message:"Error getting products",error:error.message})})}
        
    else{
        product.find({isAvailable:true}).then 
        ((products)=>{res.json(products)})
        
        .catch((error)=>{
        res.status(500).json({message:"Error getting products",error:error.message})})}
        }
    catch(error){
            res.status(500).json({message:"Error getting products",error:error.message})
    }
}

export function delProduct(req,res){
    if(!isAdmin(req)){                ////call the isAdmin function from the userControler.js file
        res.status(403).json({message:"only adimin can delete products"})

        return}
    
const productId=req.params.id

product.deleteOne({id:productId}).then(()=>{res.json({message:"product deleted successfully"})})}

export function updateProduct(req,res){
    if(!isAdmin(req)){                ////call the isAdmin function from the userControler.js file
        res.status(403).json({message:"only adimin can update products"})

        return}

const productId=req.params.id

product.updateOne({id:productId},req.body).then(()=>{res.json({message:"product updated successfully"})})
}

export function getProductById(req,res){

    const productId=req.params.id

    product.findOne({id:productId}).then((product)=>{

        if(product==null){
            res.status(404).json({message:"product not found"})
        }else{
            res.json(product)
        }})

        .catch(
            (error)=>{res.status(500).json({message:"internal server error",error:error.message})
})}