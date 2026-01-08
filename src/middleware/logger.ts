import { Request, Response, NextFunction } from "express";
export function logger(req:Request, res:Response, next:NextFunction){

    console.log( `${req.url}, ${req.method}, ${new Date().toLocaleTimeString()}`);
    next();
}