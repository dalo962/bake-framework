package com.soluvis.bake.api.cme.tenant;

import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.ResponseUtil;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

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
    @GetMapping(value = "/{id}", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchTenant(
            @PathVariable Long id
    ) {
        Tenant params = new Tenant();
        params.setDbid(id);
		ResponseTemplate rt = tenantService.searchTenant(params);
		return ResponseUtil.response(rt);
	}
	@PostMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> addTenant(
			@RequestBody Tenant body
    ) {
		ResponseTemplate rt = tenantService.addTenant(body);

		return ResponseUtil.response(rt);
	}
    @PutMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> updateTenant(
			@RequestBody Tenant body
    ) {
		ResponseTemplate rt = tenantService.updateTenant(body);

        return ResponseUtil.response(rt);
	}
    @DeleteMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> removeTenant(
			@RequestBody List<Tenant> body
    ) {
		ResponseTemplate rt = tenantService.removeTenant(body);

        return ResponseUtil.response(rt);
	}
}