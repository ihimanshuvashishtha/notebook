import express  from "express"
import { createNotes, deleteNotes, getAllNotes, getOneNotes, UpdateNotes } from "../controller/notesController.js";
import rateLimtier from "../middleware/ratelimiter.js";


const router = express.Router()

router.use(rateLimtier)
router.get("/",getAllNotes)
router.post("/",createNotes)
router.put("/:id",UpdateNotes)
router.delete("/:id",deleteNotes)
router.get("/:id",getOneNotes)


export default router;
