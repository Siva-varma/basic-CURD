let app = require('./src/app');
const connectDb = require('./src/config/db');


connectDb()

let port=5000;


app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})