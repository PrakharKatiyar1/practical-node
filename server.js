const http = require("http");
const fs = require("fs");
const a = http.createServer(req, res=>{
  if(req.method === "GET" && req.url==="/updateUser"){
    fs.writeFile("visitor.log.data","updated",(err)=>{
      if(err){
        res.end("error");
      }
      else{
        res.end("user updated");
      }
    });
  }
  else if(req.method === "GET" && req.url ==="/savelog"){
    fs.copyFile("visitor.log", "save.log",(err)=>{
      if(err){
        res.end("error");
      }
      else{
        res.end("all save");
      }
    });
  }
  else if(req.method === "POST" && req === "/backup"){
    fs.copyFile("visitor.log","save.log",(err)=>{
      if(err){
        res.end("error");
      }
      else{
        res.end("all save");
      }
    });
  }
  else if(req.method === "GET" && req === "/clearlog"){
    fs.writeFile("visitor.log","", (err)=>{
      if (err) {
        res.end("error");
      }
      else{
        res.end("clear");
      }
    })
  }
  else if(req == '/serverInfo'){
    res.end("server is running");
  }
})
const port = 3000;
Server.listen(port,() =>{
  console.log(`Server is running on port${port}`);
});