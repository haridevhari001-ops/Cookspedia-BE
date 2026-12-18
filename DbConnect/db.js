const mongoose = require('mongoose');

mongoose.connect(process.env.CONNECTION_STRING)
    .then(async () => {
        console.log("MongoDB Connected!");

        const collections = await mongoose.connection.db
            .listCollections()
            .toArray();

        console.log(
            "Available collections:",
            collections.map(c => c.name)
        );
        const db = mongoose.connection.db;

        const correctCount = await db
            .collection('recipes')
            .countDocuments();

        const wrongCount = await db
            .collection('recipies')
            .countDocuments();

        console.log("recipes count:", correctCount);
        console.log("recipies count:", wrongCount);
    })
    .catch(err => console.log("MongoDB Error:", err));