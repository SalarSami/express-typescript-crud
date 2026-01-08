import {Router} from 'express';
import{
    getAllBooks,
    getBookById,
    addNewBook,
    deleteBook,
    updateBook
}from "../controllers/book-controllers";
const route=Router();
route.get('/books', getAllBooks);
route.get('/books/:id', getBookById);
route.post('/create', addNewBook);
route.delete('/delete/:id',deleteBook);
route.put('/update',updateBook);

export default route;