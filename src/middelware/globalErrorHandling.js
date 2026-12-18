
export async function handleGlobalErr(err,req,res,next) {
    res.status(400).json({msg:"Error" , details:{
        errMsg : err.message ,
        stack:err.stack ,
        err

    }})
    
}