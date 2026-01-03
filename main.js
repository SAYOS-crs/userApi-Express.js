const Express = require('express')
const cors = require('cors')
const fs = require('node:fs')
const path = require('node:path')
const crypto = require('node:crypto')
const app = Express()
const port = 3000
// ----------------------------------------
// Part1:Simple CRUD Operations Using Express.js:
//-----------

// For all the following tasks, you must use the fs module to read and write data from a JSON file (e.g.,
// users.json). Do not store or manage data using arrays. (2 Grades)
//----------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------

const JSON_filePath = path.resolve('./users.json')


let Users = []

try {
    fs.readFile(JSON_filePath ,{encoding : 'utf-8'} , (error , data)=>{
    if (data) {
        Users = JSON.parse(data)
    }
    
})
} catch (error) {
    console.log(error);
    
}

function Update_JSON_File(UpdatedArray) {
    const writeStream = fs.createWriteStream(JSON_filePath , {flags: 'w' } )
    writeStream.write( JSON.stringify(UpdatedArray) )
}


app.use(Express.json())


// 1. Create an API that adds a new user to your users stored in a JSON file. (ensure that the email of the new user doesn’t exist before)(1
// Grades)
// o URL: POST /user
app.post('/user' ,(req , res , next)=>{

    const IsAcountExist = Users.find( (account)=>{
        return account.Email === req.body.Email
    } )
    if (IsAcountExist) {
        res.status(400).json({
            massage : 'Account already Exist'
        })
    }else{
        next()
    }

} , (req , res , next)=>{
    
    const GenratedID = crypto.randomUUID()
    req.body.id = GenratedID
    Users.push(req.body)
    Update_JSON_File(Users)
    console.log(Users);
    res.status(201).json( {
        massage : 'Account Created Successfly'
    } )
    
})
//----------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------
// 2. Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrieved from the params. (1 Grade)
// Note: Remember to update the corresponding values in the JSON file
//o URL: PATCH /user/:id
app.patch('/user/:id', (req , res , next)=>{
    
    const {id} = req.params
    const user = Users.find( u => u.id == id )
    // ------------------------------
    const IsEmail = req.body.Email ? true : false
    const IsName = req.body.name ? true : false
    const IsAge = req.body.age ? true : false
    // ------------------------------
    if ( user) {
    //-------------------------
        IsEmail && (user.Email = req.body.Email)
        IsName && (user.name = req.body.name)
        IsAge && (user.age = req.body.age)
        
        Update_JSON_File(Users)
        res.status(202).json( user)
    }else{
        
        res.status(404).json({
            massage : 'Account not found'
        })

    }

})
//----------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------
// 3. Create an API that deletes a User by ID. The user id should be retrieved from either the request body or optional params. (1 Grade)
// Note: Remember to delete the user from the file
app.delete('/user{/:id}', (req , res , next)=>{

    const UserID = req.params.id || req.body.id

    const User = Users.find( (Accound , index )=> {
        if (Accound.id == UserID) {
            
            Users.splice(index , 1)
            Update_JSON_File(Users)
            return true
        } 
        return false
    } )

    if ( User ) {
        res.json({
            massage : 'User deleted Successfly'
        })
    }else{
        res.status(400).json({
            massage : 'User ID inValid'
        })
    }
})
//----------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------
// 4. Create an API that gets a user by their name. The name will be provided as a query parameter. (1 Grade)
//  
//  
app.get('/user/{getByName}',(req , res , next)=>{
    console.log(req.url);
    if (req.query.name) {
        const UserName = req.query.name
        const UserAccount = Users.find( user => user.name == UserName )
        // -------------------------
        if (UserAccount) {
        res.status(200).json(UserAccount)
        }else{
            
            res.status(404).json({
                    massage : 'User Not Found'
            }
            )
        }
        
    }else{
        res.status(400).json({
            massage : 'inValid query'
        })
    }
})
//----------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------
//5. Create an API that gets all users from the JSON file. (1 Grade)
app.get('/users',(req , res , next)=>{
    res.json(Users)
})
//----------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------
// 6. Create an API that filters users by minimum age. (1 Grade)
//o URL: GET /user/filter
app.get('/user/filter' , (req , res , next)=>{
    const {minAge} = req.query
    if (minAge) {
      const minAgeUsers =  Users.filter( user => user.age > minAge )
      res.json(minAgeUsers)
    }else{
        res.status(400).json({
            massage : 'expected filter value'
        })
    }
})

//----------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------
//7. Create an API that gets User by ID. (1 Grade)
app.get('/user/:id' , (req , res , next)=>{
    const {id} = req.params
    if (id) {
        const user = Users.find( U => U.id == id )
        if (user) {
            res.status(200).json(user)
        }else{
            
            res.status(404).json({
                massage : 'User Not Found'
            })
        }
    }else{
        res.status(400).json({
            massage : "User ID is require"
        })
    }
} )

//----------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------
app.all('/*dummyOrAnyThing',(req , res , next)=>{
    res.status(404).json({
        massage : 'Error Endpoint not found'
    })
})

app.listen(port , ()=>{
    console.log('server is running ...');
    
})





////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//----------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------
//Part 2: ERD Diagram