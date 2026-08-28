package com.soluvis.bake.api.stat.realtime;

import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.ResponseUtil;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/stat/realtime")
@RequiredArgsConstructor
public class StatRealtimeController {
    private final static Logger logger = LoggerFactory.getLogger(StatRealtimeController.class);

	private final StatRealtimeService statRealtimeService;
	
	@GetMapping(value = "/agent", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchCAgentList(

    ) {
		ResponseTemplate rt = statRealtimeService.searchCAgentList();

		return ResponseUtil.response(rt);
	}
    
    @GetMapping(value = "/skill", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchCSkillList(

    ) {
		ResponseTemplate rt = statRealtimeService.searchCSkillList();

		return ResponseUtil.response(rt);
	}
}