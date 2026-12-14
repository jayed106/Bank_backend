const mongoose= require ("mongoose")


function connectDB() {
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("server is connected to DB");

    })
    .catch(err=>{
        console.log("DB not connected here is the error",+err);
        process.exit(1);
    })
}

module.exports= connectDB