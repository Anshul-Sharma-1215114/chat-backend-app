import { Request, Response } from "express";
import { Chat } from "../models/chat.model";
import { v4 as uuidv4 } from "uuid";
import { firestore } from "../config/firebase";
import admin from "firebase-admin";

export const createOrGetChat = async (req: Request, res: Response) => {
    const { userAId, userBId } = req.body;

    let chat = await Chat.findOne({
        where: {
            userAId, userBId
        },
    });

    if (!chat) {
        chat = await Chat.create({
            id: uuidv4(),
            userAId,
            userBId
        });
    }

    res.json({ chatId: chat.id });
}

export const sendMessage = async (req: Request, res: Response) => {
    const { chatId } = req.params as { chatId: string };
    const { senderId, text } = req.body;

    const messageRef = firestore.collection('chats').doc(chatId).collection('messages').doc();

    await messageRef.set({
        senderId,
        text,
        timestamp: Date.now(),
        readBy:[],
    });

    res.json({ messageId: messageRef.id });
}

export const getMessages = async (req: Request, res: Response) => {
    const { chatId } = req.params as { chatId: string };
    const limit = Number(req.query.limit) || 50;

    const snapshot = await firestore.collection('chats').doc(chatId).collection('messages')
        .orderBy('timestamp', 'desc')
        .limit(limit)
        .get();

    const messages = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json({ messages })
}

export const markMessagesAsRead = async (req: Request, res: Response) => {
    const { chatId, messageId } = req.params as { chatId: string; messageId: string };
    const { userId } = req.body;

    const messagesRef = firestore.collection('chats').doc(chatId).collection('messages').doc(messageId);

    await messagesRef.update({
        readBy: admin.firestore.FieldValue.arrayUnion(userId),
    });

    res.json({ success: true });
}

export const updateLastSeen = async (req: Request, res: Response) => {
    const { chatId } = req.params as { chatId: string };
    const { userId, messageId } = req.body;

    await firestore.collection("chats").doc(chatId).set(
        {
            lastSeen: {
                [userId]: messageId
            }
        },
        { merge: true }
    );

    res.json({ success: true });
}