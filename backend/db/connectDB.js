
export const connectDB=async()=>{
    try {
        const response=await mongoose.connect(PROCESS.ENV.DB_URI);
        console.log("Connected to DB!",response);
        
        
    } catch (error) {
        console.error("Error connecting to database")     
    }
}