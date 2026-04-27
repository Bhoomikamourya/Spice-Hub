import mongoose from 'mongoose';

export const dbConnection=()=>{
mongoose.connect(process.env.MONGO_URI,{
    serverSelectionTimeoutMS: 5000,
    dbName:"SpiceHub" })
    .then(()=>{
        console.log("Connected to database succesfully");
   }).catch(err=>{
    console.log(`some error occured while connecting to database ${err}`)
   })

}