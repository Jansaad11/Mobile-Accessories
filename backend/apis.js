// // get read all users
// app.use ("/user", (req,res)=>{
//     res.json([
//         {id:1,name:"Ali"},
//         {id:2,name:"Zunnoorain"}
//     ]);
// });

// // post add a user

// app.post("/user" , (req,res) =>{
//     res.json([
//         {id:1,name:"Affan"},
//         {id:2,name:"Ibbu"}
//     ]);
// });

// // put update a user but specific detail

// app.pur("/user/:id", (req,res) =>{
//     res.json({
//         message : `user ${req.params.id} updated`, data:req,body
//     });
// });


// // delete delete a user


// app.delete("/user/:id", (req,res)=>{
//     res.json({
//         message: `user ${req.params.id} deleted`
//     });
// });