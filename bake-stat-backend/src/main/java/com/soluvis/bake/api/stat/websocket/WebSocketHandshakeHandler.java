package com.soluvis.bake.api.stat.websocket;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.server.ServerHttpRequest;
import org.springframework.http.server.ServletServerHttpRequest;
import org.springframework.web.socket.WebSocketHandler;
import org.springframework.web.socket.server.support.DefaultHandshakeHandler;

import java.security.Principal;
import java.util.Map;

public class WebSocketHandshakeHandler extends DefaultHandshakeHandler {
	static final Logger logger = LoggerFactory.getLogger(WebSocketHandshakeHandler.class);
	@Override
    protected Principal determineUser(
            ServerHttpRequest request,
            WebSocketHandler wsHandler,
            Map<String, Object> attributes) {

        if (request instanceof ServletServerHttpRequest servletRequest) {
            String userId = servletRequest
                    .getServletRequest()
                    .getParameter("userId");
            logger.info("determineUser {}",userId);
            return () -> userId;
        }

        return super.determineUser(request, wsHandler, attributes);
    }
	
}