import URL from "../models/URL.js";
import generateCode from "../utils/generateCode.js";

export const shortenURL = async (req, res) => {
    try {
        const {url} = req.body ;
        if(!url){
            return res.status(400).json({status: "error" , message: "URL is required"});

        }
        
        const shortCode = generateCode();

        const newURL = await URL.create({
            originalURL: url,
            shortCode,
        });

        return res.status(201).json({
            status: "success" , 
            data: newURL,
        });

    }
    catch(error){
        return res.status(500).json({
            status: "error" ,
            message: error.message,
        });
    }
}

export const redirectURL = async(req, res) =>{
    try {
        const {shortCode} = req.params;
        const url = await URL.findOne({shortCode : shortCode});

        if(!url){
            return res.status(404).json({
                status: "error",
                message: "URL not found",
            });
        }

        url.clicks++;
        await url.save();
        return res.redirect(url.originalURL);


    }
    catch(error){
        return res.status(500).json({
            status: "error",
            message: error.message,
        });
    }
}
