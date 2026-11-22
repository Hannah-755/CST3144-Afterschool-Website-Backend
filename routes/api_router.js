let express=require("express");
let DataBase=require("../database.js");
let api=express.Router();
//FUCK ASK MISS ABOUT THIS

/*const ALLOWED_IPS=[
    "127.0.0.1"
];
api.use((request,response,next)=>
{
    let validated=ALLOWED_IPS.indexOf(request.ip)!==-1;
    if (!validated)
    {
        response.status(401).send("Not Authorized");
    }
    else
    {
        next();
    }
})*/

let db=new DataBase();

api.get('/collection/:collectionName',async(request,response,next)=>
{
    let results=await db.find(request.params.collectionName,{});
    next(results);
})

api.get("/collection/:collectionName/:id",async(request,response,next)=>
{
    let results=await db.find(request.params.collectionName, request.params.id,true);
    next(results);
})

api.post("/collection/:collectionName",async(request,response,next)=>
{
    console.log(request.body)
    let results=await db.add(request.params.collectionName,request.body);
    next(results);
})

api.put("/:collectionName/:id",async(request,response,next)=>
{
    let results=await db.update(request.params.collectionName, {_id: request.params.id},{$set});
    next(results);
})

api.delete("/:collectionName/:id",async(request,response,next)=>
{
    let results=await db.update(request.params.collectionName, {_id: request.params.id});
    next(results);
})

api.use((results,request,response,next)=>
{
    console.log(results);
    response.status(results.status).send({message: results.result});
})

module.exports=api;