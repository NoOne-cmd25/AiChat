package com.example.aichat.service;

import com.volcengine.ark.runtime.model.bot.completion.chat.BotChatCompletionRequest;
import com.volcengine.ark.runtime.model.bot.completion.chat.BotChatCompletionResult;
import com.volcengine.ark.runtime.model.completion.chat.ChatMessage;
import com.volcengine.ark.runtime.model.completion.chat.ChatMessageRole;
import com.volcengine.ark.runtime.service.ArkService;
import org.springframework.stereotype.Service;

import javax.annotation.Resource;
import java.util.ArrayList;
import java.util.List;

@Service
public class AiManage {

    @Resource
    private ArkService service;

    public String doChat(String systemPrompt,String userPrompt)
    {
        System.out.println("\n----- standard request -----");
        final List<ChatMessage> messages = new ArrayList<>();
        final ChatMessage systemMessage = ChatMessage.builder().role(ChatMessageRole.SYSTEM).content(systemPrompt).build();
        final ChatMessage userMessage = ChatMessage.builder().role(ChatMessageRole.USER).content(userPrompt).build();
        messages.add(systemMessage);
        messages.add(userMessage);

        return doChat(messages);

//        BotChatCompletionRequest chatCompletionRequest = BotChatCompletionRequest.builder()
//                .botId("bot-20251214162114-vb58l")
//                .messages(messages)
//                .build();
//
//        BotChatCompletionResult chatCompletionResult =  service.createBotChatCompletion(chatCompletionRequest);
//
////        chatCompletionResult.getChoices().forEach(choice -> System.out.println(choice.getMessage().getContent()));
//
//        service.shutdownExecutor();
//
//        // the references example
//        if (chatCompletionResult.getChoices() != null) {
//            return chatCompletionResult.getChoices().get(0).getMessage().getContent().toString();
////            chatCompletionResult.getReferences().forEach(ref -> System.out.println(ref.getUrl()));
//        }
//
//        return "No answer from AI";
    }

    public String doChat(List<ChatMessage> messages)
    {
        if(messages==null||messages.isEmpty())
        {
            return "No answer";
        }
        BotChatCompletionRequest chatCompletionRequest = BotChatCompletionRequest.builder()
                .botId("bot-20251214162114-vb58l")
                .messages(messages)
                .build();

        BotChatCompletionResult chatCompletionResult =  service.createBotChatCompletion(chatCompletionRequest);

//        chatCompletionResult.getChoices().forEach(choice -> System.out.println(choice.getMessage().getContent()));

        service.shutdownExecutor();

        // the references example
        if (chatCompletionResult.getChoices() != null) {
            return chatCompletionResult.getChoices().get(0).getMessage().getContent().toString();
//            chatCompletionResult.getReferences().forEach(ref -> System.out.println(ref.getUrl()));
        }

        return "No answer from AI";
    }
}
