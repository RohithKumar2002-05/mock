// const app = require('express');
import express from 'express';
import authRouter from './auth/authrouter.js';
const app = express();

app.use(express.json());
app.get('/', (req, res) => {   

    res.status(200).json({message:"Hello World!"});

})

app.use('/auth',authRouter);

app.listen(3001,()=>{

    console.log("Server is running on port 3001");
})
