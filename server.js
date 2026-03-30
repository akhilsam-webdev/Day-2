const express = require("express");

const app = express();

app.get("/",(req,res)=>{
    res.send("hello Akhil,snehal,shardul")
})

app.get("/about",(req,res)=>{
    res.send("This is about page")
})

app.listen(3000, () => {
  console.log("server is running on port 3000");
});
