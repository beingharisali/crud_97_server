require('dotenv').config()
const express = require('express')
const app = express()
const port = process.env.PORT
const connectDB = require('./db/connect')
const userRouter = require('./routes/user')
const cors = require('cors')

connectDB()

app.use(express.json())
app.use(cors({origin:"https://crud-97-client.vercel.app"}))
app.use('/api/v1', userRouter)
app.listen(port, ()=>{
    console.log(`Server is up and running on port ${port}`)
})



// CRUD
// C - create - POST
// R - read - GET
// U - update - PATCH / PUT
// D - delete - DELETE