
const mongodb = require('mongodb')
const mongoClient = mongodb.MongoClient

const connectionUrl = 'mongodb://127.0.0.1:27017'
const dbname = "task-4"

mongoClient.connect(connectionUrl , (error , res)=>{
    if(error){
        return console.log("error has occured")
    }
    console.log("connected successfully")
    const db = res.db(dbname)


//1
    db.collection('users').insertOne({
        name: "islam",
        age: 26
    },(error , data)=>{
        if(error){
            console.log('unable to insert data')
        }
        console.log(data.insertedId)
    })

    db.collection('users').insertOne({
        name: "mohamed",
        age: 21
    },(error , data)=>{
        if(error){
            console.log('unable to insert data')
        }
        console.log(data.insertedId)
    })


//2
    db.collection('users').insertMany(
    [{
        name: "aya",
        age: 27
    },
    {
        name: "mohanned",
        age: 27
    },
    {
        name: "ali",
        age: 25
    },
    {
        name: "esraa",
        age: 27
    },
    {
        name: "omar",
        age: 22
    },
    {
        name: "mariam",
        age: 27
    },
    {
        name: "kareem",
        age: 30
    },
    {
        name: "alaa",
        age: 19
    },
    {
        name: "shady",
        age: 27
    },
    {
        name: "jana",
        age: 16
    }] , (error , data) =>{
        if(error){
            return console.log("unable to insert data")
        }
        console.log(data.insertedCount)
    })


//3
    db.collection('users').find({age:27}).toArray((error,users)=>{
        if(error){
            return console.log("error has occured")
        }
        console.log(users)
    })


//4
    db.collection('users').find({age:27}).limit(3).toArray((error,users)=>{
            if(error){
                return console.log("error has occured")
            }
            console.log(users)
        })


//5 & 6
    db.collection('users').find({}).limit(4).toArray()
    .then((firstFour) => {
        const usersID = firstFour.map(user => user._id);
        return db.collection('users').updateMany(
            { _id: { $in: usersID } },
            { $set: { name: "mustafa" }, $inc: { age: 4 } }
        );
    })
    .then(data => console.log("No. of modified users: "+data.modifiedCount))
    .catch(error => console.log(error))


//7
    db.collection('users').updateMany({},{
        $inc: {age: 10}
    })
    .then((data) =>{console.log("No. of modified users: "+data.modifiedCount)})
    .catch((error) =>{console.log(error)})


//8 & 9
    db.collection('users').deleteMany({age: 41})
    .then((data) =>{console.log("No. of deleted users: "+data.deletedCount)})
    .catch((error) =>{console.log(error)})

})