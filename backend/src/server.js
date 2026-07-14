import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./config/db.js";

dotenv.config();
console.log(process.env.MONGO_URI);
const port = process.env.PORT || 5000 ;

const startServer = async() => {
    try{
        await connectDB();
        app.listen(port,()=>{
           console.log(`Server running on port ${port}`);
        });

    }
    catch(error){
        console.error(error);
    }
}

startServer();
