const mongoose = require('mongoose');
const url = `mongodb://127.0.0.1:27017/short-url`;
const initializeSchema =  require("./Schemas/index");
class MDBConnection {
    static async get() {
        const MongoURI = url;
        return this.connect(MongoURI);
    }

    static async connect() {
        try {
            const MongoURI = url;
            mongoose.Promise = global.Promise;
            if (this.conn) {
                console.log("#### REUSING CONNECTION ####");
                return this.conn;
            } else {
                console.log("#### NEW CONNECTION ####");
                const options = {
                    serverSelectionTimeoutMS: 10000, 
                    // useNewUrlParser: true,
                };
                this.conn = await mongoose.connect(MongoURI, options);
                console.log("######### INITIALIZED #########");
                await initializeSchema();
                console.log("######### INIT COMPLETE #########");
                return this.conn;
            }
        } catch (error) {
            console.log("Error ======> ", error);
            
        }
    }

    // static async disconnect() {
    //     console.log("### Closing connection ###");
    //     const conn = await this.conn;
    //     conn.connection.close();
    // }
}

module.exports = MDBConnection;
