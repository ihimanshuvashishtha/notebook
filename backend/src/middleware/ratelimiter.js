import ratelimit from "../config/upstash.js";

const rateLimtier = async(req, res, next)=>{
    try {
        const {success} = await ratelimit.limit("my-limit");   //in General use the user id or other thing 
        if(!success){
            return res.status(429).json({message:"Too many requests, please try again later"})
        }
        next();
    } catch (error) {
        console.log("rate limit error", error)
        next(error);
    }
 
}

export default rateLimtier