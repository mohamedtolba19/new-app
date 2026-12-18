import { pool } from "../../DB/dbConnection.js";



export async function createBlog(req,res){
     const {userId} = req.params ;
    const {title , content} = req.body

 const searchQuery = `
  SELECT id 
  FROM users 
  Where id = ?
 `
 const [queryResult]= await pool.execute(searchQuery,[userId])

if(!queryResult.length){
    res.status(404).json({msg:"Invalid User Id"})
    return

} 

const insertQuery = `
 INSERT INTO blogs (title , content , user_id)
             VALUES(?,?,?)

`

const [insertResult] = await pool.execute(insertQuery , [title , content ,  userId])

res.status(201).json({msg:"created"})
  


}


export async function updateBlog(req,res) {
    
    const {id} = req.params ;
    const {title , content} = req.body ;

    const updateQuery = `
    UPDATE blogs 
    SET title = ? , content = ?
    WHERE id = ?
    
    `
 const [queryResult] = await pool.execute(updateQuery , [title,content , id])
 !queryResult.affectedRows?res.status(404).json({msg :"Invalid Blog Id"}):
 res.status(200).json({msg :"updated"})
    
}

export async function deleteBlog(req,res) {
    
    const {id} = req.params ;


    const deleteQuery = `
    DELETE FROM blogs 
    WHERE id = ?
    
    `
 const [queryResult] = await pool.execute(deleteQuery , [ id])
 !queryResult.affectedRows?res.status(404).json({msg :"Invalid Blog Id"}):
 res.status(200).json({msg :"deleted"})

    
}

export async function getBlog(req,res) {

    const {id} = req.params 
    const selectQuery = `
    SELECT * FROM BLOGS 
    WHERE id = ?
    `

  const [queryResult] =  await  pool.execute(selectQuery , [id])

  !queryResult.length?res.status(404).json({msg:"invalid blog id "}):
  res.status(200).json({msg:"success" , blog:queryResult[0]})
    
}

export async function getUserBlogs(req,res) {
    
    const {userId} = req.params 
    const selectQuery = `
    SELECT * FROM BLOGS 
    WHERE user_id = ?
    `

  const [queryResult] =  await  pool.execute(selectQuery , [userId])

  !queryResult.length?res.status(404).json({msg:"invalid blog id "}):
  res.status(200).json({msg:"success" , userBlogs:queryResult})

}

export async function getAllBlogs(req,res) {
    
    const selectQuery = `
    SELECT b.id as blogId , b.content , b.title , u.id as userId , u.first_name FROM BLOGS as b
    JOIN users as u 
    ON b.user_id = u.id
    `

  const [queryResult] =  await  pool.execute(selectQuery)

  !queryResult.length?res.status(404).json({msg:"invalid blog id "}):
  res.status(200).json({msg:"success" , Blogs:queryResult})

    
}