import dotenv from "dotenv";

dotenv.config();

const env = {
    port: process.env.PORT,


    db: {
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.NAME
    }
}

export default env;