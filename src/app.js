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

app.get("/newapi",(req,res,err)=>{
    console.log("/newapi");
    res.send("you reached the new api path");
});

app.get("/newfeature",(req,res,err)=>{
    console.log("/newfeature");
    res.send("you reached the new feature path");
} );