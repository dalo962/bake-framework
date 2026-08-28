package com.soluvis.bake.api.stat.websocket;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@RestController
@RequestMapping("/api/v1/test")
public class WebSocketController {
	
	@Autowired
	private WebSocketService webSocketService;

	@GetMapping("/send/all")
	public String greeting(@RequestParam String message) {
		webSocketService.sendToAll(message);
		return "OK";
	}
	
	@GetMapping("/send/regist")
	public String sendRegist(@RequestParam String message, @RequestParam String userId) {
		DateTimeFormatter dtf = DateTimeFormatter.ofPattern("yyyy/MM/dd HH:mm:ss");
		message = "피크 스킬 등록|"+dtf.format(LocalDateTime.now())+"|홈마케팅서울2_유샵_비상";
		webSocketService.sendToUser(userId, message);
		return "OK";
	}
	
	@GetMapping("/send/cancel")
	public String sendCancel(@RequestParam String message, @RequestParam String userId) {
		DateTimeFormatter dtf = DateTimeFormatter.ofPattern("yyyy/MM/dd HH:mm:ss");
		message = "피크 스킬 해제|"+dtf.format(LocalDateTime.now())+"|홈마케팅서울2_유샵_비상";
		webSocketService.sendToUser(userId, message);
		return "OK";
	}
}
