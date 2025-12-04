const mongoose = require('mongoose');
const mongoURI = 'mongodb://gofood:1711@ac-ggrlcyo-shard-00-00.ygijion.mongodb.net:27017,ac-ggrlcyo-shard-00-01.ygijion.mongodb.net:27017,ac-ggrlcyo-shard-00-02.ygijion.mongodb.net:27017/gofoodmern?ssl=true&replicaSet=atlas-vxylha-shard-0&authSource=admin&retryWrites=true&w=majority'

const mongoDB = async () => {
    try {
        await mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true });

        console.log('Connected to MongoDB');

        fetchData();
    } catch (error) {
        console.error('Error connecting to MongoDB: ', error);
    }
};

async function fetchData() {
    try {
        const fetched_data = mongoose.connection.db.collection("food_item");
        const data = await fetched_data.find({}).toArray();{
        const foodCategory = mongoose.connection.db.collection("foodCategory");
        const catData = await foodCategory.find({}).toArray();{
            
        global.food_item = data;
        global.foodCategory = catData;
    }
    }

    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

module.exports = mongoDB;