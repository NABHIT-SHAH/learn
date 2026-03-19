import express from "express";
const app =express();
const port=5050;
app.listen(port,()=>{
    console.log(`App is listening to port : ${port}.`);
});
app.get("/",(req,res,err)=>{
    console.log("/path");
    res.send("you reached the root path");
});
