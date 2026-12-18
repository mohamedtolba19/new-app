
import { PORT } from "./config/config.js";
import { pool } from "./DB/dbConnection.js";
import { handleGlobalErr } from "./middelware/globalErrorHandling.js";
import { handleNotFoundErr } from "./middelware/NotfoundHandling.js";
import blogRouter from "./module/blog/blog.controller.js";
import userRouter from "./module/user/user.controller.js";

import express  from "express";


const server = express();




server.use(express.json())
const bootstrap = async ()=>{

    try {
        await pool.query("SELECT 1 + 1 AS result");
        console.log("DB connected");
        server.listen(PORT , (req,res)=>{
            console.log(`app is running on port ${PORT}`)

        })

        
    } catch (error) {
        console.log("DB failed");
        console.log(error)
        
    }

}

bootstrap()


server.use("/user" , userRouter)
server.use("/blog" , blogRouter)

server.all("{/*dummy}" , handleNotFoundErr)
server.use(handleGlobalErr)





