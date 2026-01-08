import express from "express";
import bookroutes from './routes/book-routes';
import route from "./routes/book-routes";
import { logger } from "./middleware/logger";

const app=express();
const PORT=3000;
app.use(express.json());
app.use(logger);
app.use('/api', bookroutes);


app.listen(PORT,()=>{

    console.log("Server running at port 3000");
});
