const express = require("express");
const app = express();
const PORT = 8081;
const router = require("./routes/routes")
const db = require("./mongodb/MDBConnection")


app.listen(PORT,()=>{
    console.log(`Application is Running on ${PORT}`)
})

db.get()
app.use(express.json())
app.use("/api",router)
