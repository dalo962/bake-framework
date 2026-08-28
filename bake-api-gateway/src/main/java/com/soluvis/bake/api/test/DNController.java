package com.soluvis.bake.api.test;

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
@RequestMapping("/api/v1/test")
@RequiredArgsConstructor
public class DNController {
    private final static Logger logger = LoggerFactory.getLogger(DNController.class);

	private final DNService dnService;

	@GetMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchDnList(
    ) {
		ResponseTemplate rt = dnService.searchDNList();
		return ResponseUtil.response(rt);
	}
}