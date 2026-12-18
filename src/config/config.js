import dotenv from "dotenv" ;
import path from "node:path" ;


dotenv.config({path : process.env.NODE_ENV == "DEV" ? path.resolve("./.env.dev")
    :path.resolve("./.env.prod")})

export const PORT = Number(process.env.PORT) ;
export const DB_HOST = process.env.DB_HOST ;
export const DB_USER = process.env.DB_USER  ;
export const DB_NAME = process.env.DB_NAME  ;
export const DB_PASSWORD = process.env.DB_PASSWORD  ;

console.log(DB_HOST , DB_NAME , DB_USER)
// console.log(PORT)

console.log(process.env.NODE_ENV)