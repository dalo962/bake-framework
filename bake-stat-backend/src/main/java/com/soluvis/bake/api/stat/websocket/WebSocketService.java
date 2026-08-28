package com.soluvis.bake.api.stat.websocket;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

@Service
public class WebSocketService {
	private final static Logger logger = LoggerFactory.getLogger(WebSocketService.class);
	
	private static final String TOPIC_URL = "/topic/alarm";
	private static final String QUEUE_URL = "/queue/alarm";

	@Autowired
	private SimpMessagingTemplate messagingTemplate;
	
	public void sendToAll(String message) {
		logger.info("Send ALL>>{}", message);
		messagingTemplate.convertAndSend(TOPIC_URL, message);
	}
	
	public void sendToUser(String userId, String message) {
		logger.info("Send {}}>>{}", userId, message);
		messagingTemplate.convertAndSendToUser(userId, QUEUE_URL, message);
	}
}
