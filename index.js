// import dotenv express cors
// Loads .env file contents into process.env

require('dotenv').config()
const express = require('express')
const cors = require('cors')
const router = require('./routes/route')
require('./Config/db')  

//create server using express
const bookServer = express()

//use cors in server
bookServer.use(cors())

//parses json and only looks at requests where the Content-Type header matches the type option
bookServer.use(express.json())


//use router  receive requests
bookServer.use(router)

//export image from server
bookServer.use('/uploads',express.static('./uploads'))

//port

const PORT = process.env.PORT

bookServer.listen(PORT,()=>{
    console.log(`Book Server started running at PORT:${PORT}`);
    
})

//response localhost:3000 
bookServer.get('/',(req,res)=>{
    res.status(200).send('<h1 style=color:blue>Book-Server started running successfully...</h1>')
})

//response localhost:3000/
bookServer.post('/',(req,res)=>{
    res.status(200).send('Send Request')
})