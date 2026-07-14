import express from "express" ;
import {
     shortenURL,
     redirectURL } from "../controllers/urlControllers.js";

const router = express.Router() ;

router.post("/shorten", shortenURL);
router.get("/:shortCode", redirectURL);

export default router ;