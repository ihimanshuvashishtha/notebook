import Notes from "../models/note.js";

export async function getAllNotes(req, res) {
  try {
    const notes = await Notes.find().sort({createdAt:-1});
    res.status(200).json(notes);
  } catch (error) {
    console.error("error occur", error);
    res.status(500).json({ message: "Internal server error " });
  }
  // res.status(200).json({message:"Fetch successfully"})
}

export async function getOneNotes(req,res){
    try {
        const id = req.params.id
        const note = await Notes.findById(id)
        if(!note) return res.status(404).json({message:"no notes found at that id"})
        res.status(200).json({message:"fetch successfully",note})        
    } catch (error) {
        console.error("error while fetch particular notes",error)
        res.status(500).json({message:"internal server error"})
    }
}

export async function createNotes(req, res) {
  try {
    const { title, content } = req.body;
    const newNotes = new Notes({ title, content });
    const saveNotes = await newNotes.save();
    res
      .status(201)
      .json({ message: "Post created successfully", Notes: saveNotes });
  } catch (error) {
    console.error("error occure while creating notes", error);
    res.status(500).json({ message: "internal server error" });
  }
  // res.status(201).json({message:"Post created successfully"})
}

export async function UpdateNotes(req, res) {
  try {
    const _id = req.params.id;
    const {title , content } = req.body
     const note = await Notes.findByIdAndUpdate(_id, {title,content});
     if(!note) return res.status(404).json({mesage:"content not found"})
    res.status(200).json({ mesage: "Found the notes", note });
  } catch (error) {
    console.log("error occur file updating the notes", error)
    res.status(500).json({mesage:"internals server Error"})
  }
  // res.status(200).json({message:"Post Updates succcessfully"})
}

export async function deleteNotes(req, res) {
//   res.status(200).json({ message: "Post Deleted Successfully" });
try {
    const id = req.params.id
    const noteToDelete = await Notes.findByIdAndDelete(id)
    if(!noteToDelete) return res.status(404).json({mesage:"no message to delete"})
    res.status(200).json({message:"successfully delete the notes", noteToDelete})

} catch (error) {
    console.error("Error while deleting the notes",error)
    res.status(500).json({message:"Internal server error"})
}
}
