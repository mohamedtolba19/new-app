import {Router} from "express" ;
import { deleteUser, getProfile, login, signup, updateUser } from "./user.service.js";

const userRouter = Router() ;


userRouter.post("/signup" ,signup)

userRouter.post("/login" , login)

userRouter.patch("/update/:userId" , updateUser)

userRouter.delete("/delete/:userId" , deleteUser)

userRouter.get("/profile/:userId" , getProfile)


export default userRouter