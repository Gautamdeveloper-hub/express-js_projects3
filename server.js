const bodyParser = require('body-parser');
const express = require('express');
// app.get("/"(req,res,next)=>{
  // })
  const app =express();
app.use(bodyParser.urlencoded({extended:true}));

app.get("/",(req,res,next) => {
  console.log(req.url ,req.method);
  res.send(`
    Welcome to Airbnb:
   <br>
    <a href="/register"> Add Home </a>
    `);
});

app.get( "/register",(req,res)=>{
  console.log(res.url, res.method, req.body);
 res.send(`
  <form action="/register" method="POST">
    <input type="text" name="username" placeholder="Enter name of your home" required />
     <button type="submit">submit</button>
  `)
})

app.post("/register", (req, res) => {
  console.log(req.body);
  res.send("Form submitted successfully");
});



const port =3000;
app.listen(port,()=>{
  console.log(`server running on addresss http://localhost:${port}`);
})

