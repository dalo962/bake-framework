package com.soluvis.bake.api.cme.common;

import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.ResponseUtil;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/cme/common")
@RequiredArgsConstructor
public class CommonController {
    private final static Logger logger = LoggerFactory.getLogger(CommonController.class);

	private final CommonService commonService;
	
	@GetMapping(value = "/type", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchType(HttpServletRequest request,
			@RequestParam String groupCode) {
		ResponseTemplate rt = commonService.searchType(groupCode);

		return ResponseUtil.response(rt);
	}

    @GetMapping(value = "/dependency/{id}", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchDependency(HttpServletRequest request,
			@PathVariable Long id) {
        logger.info("{}", id);
		ResponseTemplate rt = commonService.searchDependency(id);

		return ResponseUtil.response(rt);
	}
}