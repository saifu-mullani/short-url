const shortid = require('shortid');
const urlDao = require("./urlDao")


module.exports.shortenUrl = async(redirectUrl)=>{
    try {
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
        return resp.redirectUrl
    } catch (error) {
        throw error
    }
}