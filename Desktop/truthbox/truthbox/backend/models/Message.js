import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
        content: {
            type: String,
            required: true,
            trim: true,
        },
        receiver: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User", // links to the user who receives the message
            required: true,
        },
        isRead: {
            type: Boolean,
            default: false,
        },
    }, { timestamps: true } // createdAt & updatedAt
);

const Message = mongoose.model("Message", messageSchema);

export default Message;