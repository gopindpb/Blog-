import express from "express"
import { registration } from "../controllers/user.controller.js";

const route = express();

route.post("/register",registration)


export default route