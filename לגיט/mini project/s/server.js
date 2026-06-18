require("dotenv").config()
const express = require ("express")
const app = express()
const cors = require("cors")
const connectDB = require("./config/connectDB")
const corsOptions  =require("./config/corsOptions")

const PORT = process.env.PORT||1234
connectDB()
app.use(cors(corsOptions))
app.use(express.json())
app.use(express.static("public"))

app.use("/api/blog",require("./routers/blogRouter"))

app.listen(PORT,() => console.log(PORT))
