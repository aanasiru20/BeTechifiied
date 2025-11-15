require('dotenv').config();
const express = require('express');
//const path = require('path')
const app = express();
const port = process.env.PORT;

app.use(express.json());

app.use((req,res,next)=> {
    console.log(`$(req.method) $(req.url) - $(new Date())`);
    next();
});

app.post('/user', (req,res)=>{
//    res.json({echoed: req.body});
    const {name,email} = req.body;
    if(!name) return res.status(400).send("No Name");
    res.json({message: `Hello,${name}!, Registered email:${email}`})
})

app.get('/user/:id', (req,res)=>{
    const id = req.params.id
    console.log(id)
    //res.send('My Week 2 API!');
    res.send(id);
});
app.listen(port, ()=>{
    console.log(`Example app listening on port ${port}`);
});