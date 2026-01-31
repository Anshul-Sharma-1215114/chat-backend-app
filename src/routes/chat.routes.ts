import express from 'express';
import * as chatController from '../controllers/chat.contoller';

const router = express.Router();

router.post('/create', chatController.createOrGetChat);
router.post('/:chatId/message/send', chatController.sendMessage);
router.get('/:chatId/message/', chatController.getMessages);
router.post('/:chatId/message/:messageId/read', chatController.markMessagesAsRead);
router.post('/:chatId/lastseen', chatController.updateLastSeen);
router.get('/hello', (req, res) => {
    console.log("Hello route");
    res.json({ message: "Hello from the backend!" });
});


export default router;