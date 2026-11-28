const express=require("express")
const router=express.Router();
const aiControl=require("../controller/ai.controller")

router.post("/get-review",aiControl.getReview)

module.exports=router;