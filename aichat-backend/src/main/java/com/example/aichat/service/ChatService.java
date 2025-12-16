package com.example.aichat.service;

import com.example.aichat.model.ChatRoom;

import java.util.List;

public interface ChatService {

    //通过房间号，来与特定的用户聊天
    String doChat(Long roomId,String userPrompt);

    //获取当前所有的聊天房间对话
    List<ChatRoom> getChatRoom();
}
