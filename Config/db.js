const mongoose = require('mongoose')
const connectionString = process.env.dbConnectionString

mongoose.connect(connectionString).then((res)=>{
  console.log("MongoDB database successfullly connected with bookStore server")
}).catch((error)=>{
    console.log("connection failed",error)
})
