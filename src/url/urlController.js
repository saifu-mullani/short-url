const express = require("express");
const router = express.Router();
const urlService = require("./urlService")

router.get("/test",(req,res)=>{

    try {
        console.log("/test")
        return res.status(200).json({status:"success", result:"success", error:null})
    } catch (error) {
        throw error
    }
})

router.post("/shorten",async (req,res)=>{
    try {
        const {redirectUrl} = req.body;
        console.log(redirectUrl,redirectUrl)
        let result = await urlService.shortenUrl(redirectUrl)
        return res.status(200).json({status:"success", result, error:null})

    } catch (error) {
        throw error
    }
})

router.get("/:shortid",async(req,res)=>{
    try {
        const {shortid } = req.params || {}
        console.log(req.params )

        let result = await urlService.getUrl(shortid)
        console.log("result",result)
        return res.redirect(result)
        // return res.status(200).json({status:"success", result, error:null})
        
    } catch (error) {
        throw error
    }
})
module.exports = router