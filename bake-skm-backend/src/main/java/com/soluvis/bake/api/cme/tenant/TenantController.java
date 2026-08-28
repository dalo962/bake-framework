package com.soluvis.bake.api.cme.tenant;

import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.ResponseUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/cme/tenant")
@RequiredArgsConstructor
public class TenantController {

	private final TenantService tenantService;
	
	@GetMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchTenantList(
			@RequestParam(required = false) String filter
    ) {
		ResponseTemplate rt = tenantService.searchTenantList(filter);
		return ResponseUtil.response(rt);
	}
}