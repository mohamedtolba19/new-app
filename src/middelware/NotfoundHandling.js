export async function handleNotFoundErr(req,res) {

    res.status(404).json({msg:`Invalid url ${req.url} or method ${req.method}`})
    
}