
const { MongoClient, ObjectId } = require("mongodb")

const url = "mongodb://localhost:27017"

const client = new MongoClient(url)

const dbName = "task-1"
async function addUser() {

    try {
        await client.connect()
        console.log("connected to DB successfully!!")

        const db = client.db(dbName)
        const users = db.collection("users")

        const result = await users.insertOne({
            name: "Azza",
            age: 22,
            city: "cairo"
        })

        console.log("Inserted document Id :", result.insertedId)

        await  addNewUser(users)

        await addMany(users)
        await countUsers(users)
        await limitUsers(users)
        await findUser(users, "69ba165360f1dfdac2221eb7")

        await updateUser(users, "69ba165360f1dfdac2221eb7")
        await updateManyUsers(users)
        await deleteUser(users, "69ba165360f1dfdac2221eb7")
           await deleteManyUsers(users)

    }

    catch (err) {
        console.log(err)
    }
}


addUser()


async function addNewUser(users) {
    const result = await users.insertOne({
        name: "hossam",
        age: 35,
        city: "cairo"
    })

    console.log("Inserted document Id :", result.insertedId)
}
//////////////////////////////////////////////////////
async function addMany(users) {
    const result = await users.insertMany([
        {
            name: "mustafa",
            age: 18,
            city: "alex"
        },
        {
            name: "manem",
            age: 25,
            city: "cairo"
        },
        {
            name: "mona",
            age: 27,
            city: "tanta"
        },
        {
            name: "adel",
            age: 15,
            city: "mansoura"
        },
        {
            name: "maha",
            age: 27,
            city: "alex"
        },
        {
            name: "Alaa",
            age: 18,
            city: "alex"
        },
        {
            name: "Aya",
            age: 27,
            city: "alex"
        },
        {
            name: "Gory",
            age: 18,
            city: "cairo"
        },
        {
            name: "Abeer",
            age: 27,
            city: "alex"
        },
        {
            name: "malak",
            age: 27,
            city: "cairo"
        },
    ])

    console.log("Inserted documents :", result.insertedCount)
}
///////////////////////////////////////////////////////////////////
async function countUsers(users) {
    const count = await users.countDocuments({ age: 27 })

    console.log("users with the same age :", count)
}
///////////////////////////////////////////////////////////////
async function limitUsers(users) {

    const data = await users.find({ age: 27 }).limit(3).toArray()

    console.log("Limited users :", data)
}
///////////////////////////////////////////////////////////
async function findUser(users, id) {
    const user = await users.findOne({ _id: new ObjectId(id) })

    if (user) {
        console.log('found user :', user)
    } else {
        console.log('user not found')
    }
}
//////////////////////////////////////////////////////////////
async function updateUser(users, id) {
    const result = await users.updateOne(
        { _id: new ObjectId(id) },
        {
            $set: { name: "marwan" },
            $inc: { age: 50 }
        }
    )
    console.log("Modified :", result.modifiedCount)
}
//////////////////////////////////////////////////////////
async function updateManyUsers(users) {
    const result = await users.updateMany(
        {},
        {
            $inc: { age: 5 }
        }
    )

    console.log("Modified Docs : ", result.modifiedCount)
}
///////////////////////////////////////////////////////////////
async function deleteUser(users, id) {

    const result = await users.deleteOne({
        _id: new ObjectId(id)
    })

    console.log("deleted Docs :", result.deletedCount)
}
//////////////////////////////////////////////////////////////

async function deleteManyUsers(users) {
    const result = await users.deleteMany({
       age:30
    })

    console.log("Deleted Docs :", result.deletedCount)
}
