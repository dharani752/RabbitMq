const {Post_order}=require('../collection/Curd_collection') 
const express=require('express')
const router=express.Router()
router.post('/',Post_order) 
module.exports={router}