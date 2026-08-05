const mongoose = require('mongoose');
const MONGODB_URI = "mongodb+srv://setwindowsofficial:Anurag@cluster0.r2smljl.mongodb.net/database";

async function main() {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB!");

    const db = mongoose.connection.db;

    const categories = await db.collection('blogcategories').find({}).toArray();
    console.log("\n--- Categories ---");
    console.log(categories.map(c => ({ id: c._id.toString(), name: c.name, slug: c.slug })));

    const blogs = await db.collection('blogs').find({}).toArray();
    console.log("\n--- Blogs ---");
    console.log(blogs.map(b => ({
        id: b._id.toString(),
        title: b.title,
        category: b.category ? b.category.toString() : null,
        categoryType: b.category ? typeof b.category : null,
        status: b.status,
        isDeleted: b.isDeleted
    })));

    await mongoose.disconnect();
}

main().catch(console.error);
