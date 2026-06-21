const express=require("express");
const mongoose=require("mongoose");
const port=4009;
const app=express();

// middlewere
app.use(express.json());
app.use(express.urlencoded({extended:true}));//maintain form data
app.set("view engine","ejs");

// db-connect
mongoose.connect("mongodb://127.0.0.1:27017/keep")
.then(()=>console.log("Database connected...😊"))
.catch(()=>console.log("Erroe aa gaya 😏"))

// Design a schema
const taskSchema=new mongoose.Schema({
    message:{
        type:String,
        minlength:1,
        required:true
    }
})

// model
const todo=mongoose.model("todo",taskSchema);

// post request
app.post("/google_keep",async(req,res)=>{
    try{
        console.log(req.body);
        let data=await todo.create(req.body);
        console.log(data);
        res.redirect("/createtodo")

    } catch(err){
        console.log("ye error aa gaya 👉👉👉");
        console.log(err);
        res.status(500).send("Error while creating todo");
    }
})

// creare todo
app.get("/createtodo",async(req,res)=>{
    let alltasks=await todo.find();
    console.log(alltasks);
    res.render("todo.ejs",{alltasks})
})


// update todo
// app.post("/update",async(req,res)=>{

// })

// test
// app.get("/test",async(req,res)=>{
//     let data
//     // data=await todo.find({message:"jagjeet"});// bring all data 
//     data=await todo.findOne({message:"jagjeet"});// find only one data
//     data=await todo.updateMany({message:"jagjeet"},{message:"jaggudada"});// update many/all data
//     data=await todo.deleteOne({message:"jaggudada"});// delete one data
//     data=await todo.findOne({message:"jagjeet"});// 
//     console.log(data);
//     res.send("bt test route")
// })

// Delete Item
app.get("/delete/:userId",async(req,res)=>{
    let id=req.params.userId;
    let data=await todo.findByIdAndDelete(id)
    res.redirect("/createtodo")

})

// edit Item
app.get("/edit/:userId",async(req,res)=>{
    let id=req.params.userId;
    let data= await todo.findById(id);
    res.render("edit.ejs",{data})
})

// update
app.post("/update/:userid",async(req,res)=>{
    let idx=req.params.userid;
    let data=await todo.findByIdAndUpdate(idx,req.body,{new:true});
    res.redirect("/createtodo")
})
// Home route 
app.get("/",(req,res)=>{
    res.render("home.ejs")
    // res.send("Welcome to home route , to create todo list go to '/createtodo' route")
})

app.listen(port,()=>{
    console.log("server is running.🚗.🏃.🚗.🏃");
})
