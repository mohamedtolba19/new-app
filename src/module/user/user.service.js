import { pool } from "../../DB/dbConnection.js";


export async function signup(req,res){
    const {email} = req.body ;
    const searchQuery = `SELECT * FROM users WHERE users.email = '${email}' ` ;
   const [serachResult] =  await pool.query(searchQuery) ;
 
   if(serachResult.length !=0){
    res.status(409).json({
        msg:"email already exist"
    })
   
    return
    
   }else{const {firstName , lastName , password  } = req.body ;
   const insertQuery = `INSERT INTO users (first_name, last_name, email, password) VALUES(?,?,?,?)`

   try {
     const result =  await pool.query(insertQuery , [firstName , lastName , email , password])
     res.status(201).json({msg:"created" , result})
    
   } catch (error) {
    console.log("failed insert data")
    console.log(error)}
   
   }

}

export async function login(req,res){

    const {email , password} = req.body ;

    const searchQuery = `
    SELECT * 
    FROM users 
    Where email = ? and password = ?
    `
   const [queryResult] = await pool.execute(searchQuery , [email , password])

   queryResult.length==0?res.status(404).json({msg:"invalid email or password"}):
   res.status(200).json({msg:"logged in" , user:queryResult})

}

export async function updateUser(req,res){
     const {userId} = req.params ;
    const {firstName , lastName} = req.body ;

    const updateQuery = `
    UPDATE users
    SET first_name = ? , last_name = ? 
    WHERE id = ?
    `
  const [queryResult] = await pool.execute(updateQuery , [firstName , lastName , userId])

  !queryResult.affectedRows? res.status(404).json({msg:"invalid user id"}):
  res.status(200).json({msg:"updated"})

}

export async function deleteUser(req,res){
  const {userId} = req.params ;
   

    const deleteQuery = `
   DELETE 
   FROM USERS 
   WHERE id = ?

    `
  const [queryResult] = await pool.execute(deleteQuery , [userId])

  !queryResult.affectedRows? res.status(404).json({msg:"invalid user id"}):
  res.status(200).json({msg:"deleted"})


}
    
export async function  getProfile(req,res) {
     const {userId} = req.params ;
   

    const selectQuery = `
  
    SELECT * 
    FROM users
    WHERE id = ?

    `
  const [queryResult] = await pool.execute(selectQuery , [userId])

  !queryResult.length? res.status(404).json({msg:"invalid user id"}):
  res.status(200).json({msg:"done" , user : queryResult[0]})

}

