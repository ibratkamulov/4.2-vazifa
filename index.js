const fs=require("fs")

fs.mkdir("html",(error)=>{
   if(error) console.log(error);
})
 
fs.appendFileSync("html/index.html","salom")  

fs.mkdir("static",(error)=>{
    if(error) console.log(error);
})

fs.appendFileSync("static/script.js","salom")
fs.appendFileSync("static/script.ts","salom")
fs.appendFileSync("static/stayl.css","salom") 
fs.appendFileSync("go.mod","salom") 
fs.appendFileSync("go.sum","salom") 
fs.appendFileSync("golang-todo-app","salom") 
fs.appendFileSync("main.go","salom") 
fs.appendFileSync("README.md","salom")








