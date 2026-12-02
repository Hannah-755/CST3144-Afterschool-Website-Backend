let express=require("express");
let DataBase=require("../database.js");
let api=express.Router();

let db=new DataBase();

api.get('/collection/:collectionName',async(request,response,next)=>
{
    let toFind;
    const search=request.query.search;
    ((search===undefined)||search==="") ? toFind={} : toFind={$or:
            [
                {subject:{$regex:search,$options:"i"}},
                {location:{$regex:search,$options:"i"}},
                {teacherid:{$regex:search,$options:"i"}},
                {$expr:{$regexMatch:
                    {input: {$toString: "$space"},
                    regex:search,options:"i"}}
                },
                {$expr:{$regexMatch:
                    {input: {$toString: "$price"},
                    regex:search,options:"i"}}
                }
            ]
        }
    let results=await db.find(request.params.collectionName,toFind);
    next(results);
})

api.get("/collection/:collectionName/:id",async(request,response,next)=>
{
    let results=await db.find(request.params.collectionName, request.params.id,true);
    next(results);
})

api.get("/enrolment/:lessonid",async (request,response,next) => 
{
    let results=await db.find("lessons",request.params.lessonid,true);
    if (results.status===200)
    {
        results={status:results.status,result:String("Enrolment: "+ JSON.parse(results.result).enrolment)};
    }
    next(results);
})

api.post("/collection/:collectionName",async(request,response,next)=>
{
    let results=await db.add(request.params.collectionName,request.body);
    next(results);
})

api.put("/collection/:collectionName/:id",async(request,response,next)=>
{
    let results=await db.update(request.params.collectionName, request.params.id,{$set:request.body});
    next(results);
})

api.delete("/collection/:collectionName/:id",async(request,response,next)=>
{
    let results=await db.delete(request.params.collectionName, request.params.id);
    next(results);
})

api.use((results,request,response,next)=>
{
    response.status(results.status).send(results.result);
})

module.exports=api;