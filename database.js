let {MongoClient, ObjectId}=require('mongodb');

let dotenv=require('dotenv');
dotenv.config();

class DataBase
{
    constructor()
    {
        const uri=process.env.dbURI;
        this.client=new MongoClient(uri);
        this.db=this.client.db("webstore");
    }

    async connect()
    {
        try
        {
            await this.client.connect();
            console.log("Connected to MongoDB");
        }
        catch (error)
        {
            console.log("MongoDB connection failed:",error);
        }
    }

    //List of collections to ensure a collection actually exists in the database
    async collection_check(collection)
    {
        const collections = await this.db.listCollections().toArray();
        const collectionName=collections.map(c => c.name);

        return collectionName.includes(collection)
    }

    async find(collectionSearch,toFind,id=false)
    {
        let result;
        let status;

        if (await this.collection_check(collectionSearch)===false)
        {
            return ({status:400, result:"Invalid collection"});
        }
        
        console.log(this.collectionNames);
        try
        {
            let toSearch=this.db.collection(collectionSearch);
            if (id)
            {
                if (!ObjectId.isValid(id))
                {
                    return ({status:400, result:"Invalid ObjectId"});
                }
                result=await toSearch.findOne({_id: new ObjectId(toFind)});
            }
            else
            {
                result=await toSearch.find(toFind).toArray();
            }
            status=200;
        }
        catch (error)
        {
            status=400;
            result=error.toString();
            console.log("result:",result)
        }
        finally
        {
            return {status: status, result: result}
        }
    }

    async add(collectionAdd,query)
    {
        let result;
        let status;

        if (await this.collection_check(collectionAdd)===false)
        {
            return ({status:400, result:"Invalid collection"});
        }

        try
        {
            let toAdd=this.db.collection(collectionAdd);
            result=await toAdd.insertOne(query);
            status=200;
        }
        catch (error)
        {
            status=400;
            result=error.toString();
        }
        finally
        {
            return {status: status, result: result}
        }
    }

    async update(collectionUpdate,query,updateTo)
    {
        let result;
        let status;

        if (await this.collection_check(collectionUpdate)===false)
        {
            return ({status:400, result:"Invalid collection"});
        }

        try
        {
            let toUpdate=this.db.collection(collectionUpdate);
            result=await toUpdate.updateOne(query,updateTo);
            status=200;
        }
        catch (error)
        {
            status=400;
            result=error.toString();
        }
        finally
        {
            return {status: status, result: result}
        }
    }

    async delete(collectionDelete,query)
    {
        let result;
        let status;

        if (await this.collection_check(collectionDelete)===false)
        {
            return ({status:400, result:"Invalid collection"});
        }

        try
        {
            let toDelete=this.db.collection(collectionDelete);
            result=await toDelete.deleteOne(query);
            status=200;
        }
        catch (error)
        {
            status=400;
            result=error.toString();
        }
        finally
        {
            return {status: status, result: result}
        }
    }

    async close()
    {
        this.client.close();
    }
}

module.exports=DataBase;