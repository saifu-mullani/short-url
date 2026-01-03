const shortid = require('shortid');
const urlDao = require("./urlDao")


module.exports.shortenUrl = async(redirectUrl)=>{
    try {

        const existingUrl = await urlDao.findOneAndUpdate("url_details",{redirectUrl});
      
        if(existingUrl){
            return {redirectUrl,shortId : existingUrl.shortId}
        }

        let shortId = shortid.generate()
        console.log("shortId",shortId)
        let resp = await urlDao.addData("url_details",{redirectUrl,shortId})
        return {redirectUrl,shortId}
    } catch (error) {
        throw error
    }
}
module.exports.getUrl = async(shortId)=>{
    try {

        let resp = await urlDao.findOneAndUpdate("url_details",{shortId}, { $inc: { clicks: 1 } });
        console.log(JSON.stringify(resp))
        if(!resp || !resp.redirectUrl) throw "No URL Found"
        return resp.redirectUrl
    } catch (error) {
        throw error
    }
}