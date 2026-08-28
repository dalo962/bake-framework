package com.soluvis.bake.api.viewflow.ivr;

import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.ResponseUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/viewflow/ivr")
@RequiredArgsConstructor
public class ViewFlowIvrController {

	private final ViewFlowIvrService viewFlowIvrService;
	
	@PostMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> setIVRStrategies() {
		ResponseTemplate rt = viewFlowIvrService.setViewFlowIvrStrategies();
		return ResponseUtil.response(rt);
	}
}