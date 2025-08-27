const express=require('express')
const app=express();
app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.get('/',(req,res)=>
{
    res.send('Hello');
})
app.listen(4000,()=>
{
    console.log("server connected on port 3000");
    
})