const product=require("../model/Product");
const cloudinary=require("../config/cloudinary");
const Product = require("../model/Product");


const getProducts=async(req,res)=>{
    try{
      const products=await Product.find({});
      res.json(products);
    }
    catch(error){
      res.status(500).json({message: 'Server Error'});
    }
};


const getProductById=async(req,res)=>{
    try{
       const product=await Product.findById(req.params.id);
        if(product){
            res.json(product);
        }
        else{
            res.status(404).json({message:'Product not found'});
        }
    }
    catch(error){
        res.status(500).json({message:'Server Error'});
    }
}

const createProduct=async(req,res)=>{
    try{
    const {name,description,price,category,stock}=req.body;
    let imageURL='';
    if(req.file){
        const result=await cloudinary.uploader.upload(req.file.path);
        imageURL=result.secure_url;
    }
    const product=new Product({name,description,price,category,stock,imageURL});
    const savedProduct=await product.save();
    res.status(201).json({savedProduct});
}
catch(error){
    console.error("Create Product Error:", error); 
    res.status(500).json({message:'Server Error'});
}
};

const updateProduct=async(req,res)=>{
    try{
       const{name,description,price,category,stock}=req.body;
       const product=await Product.findById(req.params.id);
       if(product){
        product.name=name || product.name;
        product.description=description || product.description;
        product.price=price || product.price;
        product.category=category || product.category;
        product.stock=stock || product.stock;
        if(req.file){
            const result=await cloudinary.uploader.upload(req.file.path);
            product.imageURL=result.secure_url;
        }
        const updatedProduct=await product.save();
        res.json(updatedProduct);
       }
       else{
        res.status(404).json({message:'Product not fount'});
       }
    }
    catch(error){
    res.status(500).json({message:'Server error'});
    }
};

const deleteProduct=async(req,res)=>{
    try{
       const product=await Product.findById(req.params.id);
       if(product)
       {
        await product.deleteOne();
        res.json({message:"Product removed"});
       }
       else{
        res.status(404).json({message:"Product not found"});
       }
    }
    catch(error){
        res.status(500).json({message:"Server error"});
    }
};

module.exports={getProducts,getProductById,createProduct,updateProduct,deleteProduct};