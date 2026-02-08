const express =require("express");
const app =express();
const port =8080;
const mongoose = require('mongoose');
const path=require("path");
const chat=require ("./models/chat.js");

app.set("views", path.join(__dirname, "views"));
app.set("view engine","ejs");
 app.use(express.static(path.join(__dirname,"public")))



main().then(()=>{
    console.log("Connection Successful");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/projectone');
}
//Index routes
app.get("/texts", async (req,res)=>{
    let texts=  await chat.find();
    console.log(texts);
    res.render("view.ejs",{texts});
});
//New Route
app.get("/texts/new", (req, res) => {
    res.render("new.ejs");
});
 

app.get("/",(req,res)=>{
    res.send("server is working ");
});


app.listen(port, () => {
    console.log(`Server is working on port ${port}`);
});