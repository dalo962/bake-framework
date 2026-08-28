package com.soluvis.bake.api.stat.pulse;

import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.ResponseUtil;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/stat/pulse")
@RequiredArgsConstructor
public class StatPulseController {
    private final static Logger logger = LoggerFactory.getLogger(StatPulseController.class);

	private final StatPulseService statPulseService;

    @PostMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> savePageData(
            @RequestBody StatPulse statPulse
    ) {
		ResponseTemplate rt = statPulseService.savePulsePage(statPulse);

		return ResponseUtil.response(rt);
	}
	
	@GetMapping(value = "/sheet", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchStatPulseList (
    ) {
		ResponseTemplate rt = statPulseService.searchStatPulseList();

		return ResponseUtil.response(rt);
	}

    @PostMapping(value = "/sheet", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> saveStatPulseList(
            @RequestBody List<StatPulse> list
    ) {
		ResponseTemplate rt = statPulseService.saveStatPulseList(list);

		return ResponseUtil.response(rt);
	}
}