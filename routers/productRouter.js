import express from "express";
import { createProduct, getAllProducts,delProduct,updateProduct,getProductById } from "../controllers/productController.js"

const productRouter=express.Router()

productRouter.post("/create",createProduct)
productRouter.get("/getAll",getAllProducts)
productRouter.delete("/:id",delProduct)
productRouter.put("/:id",updateProduct)
productRouter.get("/:id",getProductById)


export default productRouter