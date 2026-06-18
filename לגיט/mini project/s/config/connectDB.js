const mongoose=require("mongoose")
const connectDB=async()=>{
    try{
        await mongoose.connect(process.env.database_url)
    }
    catch(err){
        console.error("error"+err)

    }
}
module.exports=connectDB