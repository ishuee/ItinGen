import express from "express";
import {generateItinerary} from "../controllers/MainControllers.js";


const Router=express.Router();

Router.post("/generate-itinerary",generateItinerary);


export default Router;

