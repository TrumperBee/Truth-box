import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
        content: {
            type: String,
            required: true,
            trim: true,
        },
        createdAt: {
            type: Date,
            default: Date.now,
        },
    }, { collection: "messages" } // ensures it stores in `messages` collection
);

const Message = mongoose.model("Message", messageSchema);

export default Message;