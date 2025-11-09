const {MongoClient} = require('mongodb');
const client = new MongoClient('mongodb://localhost:27017');
// client.connect()
//     .then(() => {
//         console.log('connected to MongoDB');
//     })
//     .catch(err => {
//         console.log('Error connecting to MongoDB',err);
//     })
//     .finally(() => {
//         client.close();
//     })

async function run() {
    try{
        await client.connect();
        console.log('connected to MongDB');
        const db = client.db('universityDB');
        const students = db.collection('students');
        // your code...
        // const result = await students.insertOne({name:'Osman', age: 23, 
        //     department: ' Computer Science'});
        //     console.log('inserted documents with _id:', result.insertedId);

            // Insert Many Documents
        const insertMany = await students.insertMany([
            { name: 'Aweis', age: 21, department: 'CS' },
            { name: 'Mohamed', age: 21, department: 'IT' },
            { name: 'Halima', age: 22, department: 'Networking' },
            { name: 'Gedi', age: 20, department: 'Math' },
            { name: 'Fardouz', age: 20, department: 'Medicine' },
            { name: 'Maryan', age: 23, department: 'Biology' }
            

        ]);
        console.log('Inserted documents...', insertMany.insertedCount);

        // Read All Documents
        const allStudents = await students.find({}).toArray();
        console.log('All students:', allStudents);

        // Update One Document
        const updateResult = await students.updateOne(
            { name: 'Mohamed' },
            { $set: { department: 'Software Engineering' } }
        );
        console.log('Updated documents...:', updateResult.modifiedCount);

        //  Delete One Document
        const deleteResult = await students.deleteOne({ name: 'Gedi' });
        console.log('Deleted documents...', deleteResult.deletedCount);
    } catch(err){
        console.log('Error connecting to MongDB',err);
    } finally{
        await client.close();
    }
    }
    run();
    