package com.soluvis.bake.api.stat.websocket;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.messaging.SessionConnectedEvent;
import org.springframework.web.socket.messaging.SessionDisconnectEvent;

import java.security.Principal;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

@Component
public class WebSocketEventListener {
	static final Logger logger = LoggerFactory.getLogger(WebSocketEventListener.class);
	
	private final Set<String> sessions = ConcurrentHashMap.newKeySet();
	
	public boolean containUser(String userId) {
		return sessions.contains(userId);
	}
	
	@EventListener
	public void handleConnected(SessionConnectedEvent event) {
	    Principal user = event.getUser();
	    if(user != null) {
	    	sessions.add(user.getName());
		    logger.info("SessionConnectedEvent user[{}] session[{}]", user.getName(), sessions.size());
	    }
	}
	
	@EventListener
	public void handleDisconnected(SessionDisconnectEvent event) {
	    Principal user = event.getUser();
	    if(user != null) {
	    	sessions.remove(user.getName());

	    	logger.info("SessionDisconnectEvent user[{}] session[{}]", user.getName(), sessions.size());
	    }
	}
}
