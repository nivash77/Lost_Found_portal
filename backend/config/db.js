import mongoose from "mongoose";
import keys from "./keys.js"; 


 const connectDB = async () => {
  try {
    const conn = await mongoose.connect(keys.mongoURI);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1); 
  }
};
export default connectDB; 

// import mongoose from "mongoose";
// import keys from "./keys.js"; 


//  const connectDB = async () => {
//   try {
//     const conn = await mongoose.connect(keys.mongoURI, {
//       useNewUrlParser: true,
//       useUnifiedTopology: true,
//     });

//     console.log(`MongoDB Connected: ${conn.connection.host}`);
//   } catch (error) {
//     console.error(`Error connecting to MongoDB: ${error.message}`);
//     process.exit(1); 
//   }
// };
// export default connectDB;