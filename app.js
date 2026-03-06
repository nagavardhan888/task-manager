const express =  require('express');
const app = express();
const port = process.env.PORT || 3000;

const mongoose = require('mongoose');
const Task = require("./models/task");
mongoose.connect("mongodb://localhost:27017/taskDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));
app.set('view engine','ejs');
app.use(express.urlencoded({extended:true}));
app.use(express.static("public"));
app.get("/",async (req,res)=>{
    const tasks = await Task.find();
    console.log(tasks);
    total = tasks.length;
    completed = tasks.filter(task => task.completed).length;
    pending = total-completed
    res.render("index",{tasks:tasks})
})
app.post("/create",async (req,res)=>{
   const newTask= new Task({
    task:req.body.task,
    completed:false,
   })
   await newTask.save();
    res.redirect("/");
})
app.get('/delete',async (req,res)=>{
    const id = req.query.id;
    await Task.findByIdAndDelete(id)
    res.redirect("/")
})
app.get('/complete',async (req,res)=>{
    const id = req.query.id;
     await Task.findByIdAndUpdate(id, { completed: true });
     res.redirect("/");
})
app.get('/incomplete',async (req,res)=>{
    const id = req.query.id;
    await Task.findByIdAndUpdate(id, { completed: false });
    res.redirect("/");
})
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});