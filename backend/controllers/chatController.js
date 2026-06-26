import Chat from "../models/chat.models.js";

export const getChatHistory = async (req, res) => {
try {
const chats = await Chat.find({
user: req.user._id,
}).sort({ createdAt: -1 });

res.json(chats);

} catch (error) {
res.status(500).json({
message: error.message,
});
}
};

export const deleteChat = async (req, res) => {
try {
await Chat.findByIdAndDelete(req.params.id);

```
res.json({
  message: "Chat deleted",
});
```

} catch (error) {
res.status(500).json({
message: error.message,
});
}
};
