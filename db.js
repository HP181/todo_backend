// import{Pool} from 'pg';

// const pool = new Pool({
//     user: "postgres",
//     host: "localhost",
//     password: "150119",
//     port: 5432,
//     database: "tododb"
// });

// export default pool;


import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config({path: "./.env"});

const pool = new Pool({
  user: process.env.PG_USER,
  host: process.env.PG_HOST,
  password: process.env.PG_PASSWORD,
  port: Number(process.env.PG_PORT),
  database: process.env.PG_DATABASE,
  ssl: process.env.PG_SSL === "true" ? { rejectUnauthorized: false } : false,
});


export default pool;