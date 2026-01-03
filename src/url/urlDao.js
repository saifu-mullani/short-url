const mongoose = require("mongoose");

module.exports.addData = async (collection = "" , data) => {
  try {

    let resp = await mongoose.model(collection).create(data); 
    return resp
  } catch (error) {
    let err = error.error || error.message || error
    console.log(`Error ::: ${JSON.stringify(err)}`)
    if(err.includes(`E11000 duplicate key`)){
      throw "Already exists"
    }
    throw error
  }
};
module.exports.findData = async (collection = "" , filter, project={}, sort={}) => {
  try {

    let resp = await mongoose.model(collection).find(filter,project,sort); 
    return resp
  } catch (error) {
    let err = error.error || error.message || error
    console.log(`Error ::: ${JSON.stringify(err)}`)
    if(err.includes(`E11000 duplicate key`)){
      throw "Already exists"
    }
    throw error
  }
};
module.exports.findOneAndUpdate = async (collection = "" , filter, updateData={}) => {
  try {

    let resp = await mongoose.model(collection).findOneAndUpdate(filter,updateData); 
    return resp
  } catch (error) {
    let err = error.error || error.message || error
    console.log(`Error ::: ${JSON.stringify(err)}`)
    if(err.includes(`E11000 duplicate key`)){
      throw "Already exists"
    }
    throw error
  }
};