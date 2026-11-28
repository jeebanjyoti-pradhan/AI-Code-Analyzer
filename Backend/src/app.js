
const express=require("express")
const aiRoute=require("./routes/ai.routes")
const cors=require("cors")


const app=express()
app.use(express.json())
app.use(cors())

app.use("/ai",aiRoute)

module.exports=app;