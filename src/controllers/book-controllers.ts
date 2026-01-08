import {Request, Response} from 'express';

interface Book {

    id:number,
    title:string;
    author:string;
}

const Books:Book[]=[
    {id:1,title:"Mars",author:"Elon Musk"},
    {id:2,title:"Facebook",author:"M Zuckerberg"},
    {id:3,title:"Microsoft",author:"Bill Gates"}
]

export function getAllBooks(req:Request, res:Response){
    res.status(200).json({
        Message:"All Books Fetched",
        data:Books,
    })
}

export function getBookById(req:Request, res:Response){
    const id=Number(req.params.id);
    if(!id){
        return res.status(400).json({Message:"Book is not found"})
    }
    const book=Books.find(b=>b.id==id);
    if(!book){
        return res.status(400).json({message:"bad request book not found"});

    }
    res.status(200).json({message:"Book available",data:book})
}
export function addNewBook(req:Request, res:Response){
    const {title, author}=req.body;
    if(!title||!author){

        return res.status(400).json({message:"Title or  author is required"});
    }
    const newBook:Book={
        id:Books.length+1,
        title:title,
        author:author
    }
    Books.push(newBook);
    res.status(200).json({message:"Book added succesfuly", data:newBook})
}

export function deleteBook(req:Request, res:Response){

    const id=Number(req.params.id);
    if(!id){
        return res.status(400).json({message:"id not found"});
    } 
    const index=Books.findIndex(b=>b.id==id);
    if(index==-1){
        return res.status(400).json({message:"index not found"})
    }
    Books.splice(index,1);
    res.status(200).json({message:"book deleted succesfuly",data:Books})
}
export function updateBook(req:Request, res:Response){
    const id=Number(req.params.id);
    if(!id){
        return res.status(400).json({message:"id not found"})
    }
    const index=Books.findIndex(b=>b.id==id);
    const {author, title}=req.body;
    if (!title || !author) {
    return res.status(400).json({ message: "Title or Author is required." });
    }
    if (index === -1) {
    return res.status(404).json({ message: "Book not found" });
}
    const newBook={
        id:id,
        title:title,
        author:author
    }
    Books[index]=newBook;
    res.status(200).json({message:"update done succesfully", data:Books});

}