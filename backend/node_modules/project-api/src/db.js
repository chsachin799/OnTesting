// services/project-api/src/db.js

const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI, {
            // These options are often deprecated but good to have for older versions:
            // useNewUrlParser: true,
            // useUnifiedTopology: true,
            // useFindAndModify: false, 
            // useCreateIndex: true,
        });

        // 💡 CRUCIAL: Log the success message explicitly here
        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
        
    } catch (error) {
        // 💡 CRUCIAL: Log the failure and exit the application
        console.error(`❌ MongoDB Connection Error: ${error.message}`);
        process.exit(1);
    }
};

module.exports = connectDB;