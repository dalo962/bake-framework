package com.soluvis.bake.api.cme.type;

import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.ResponseUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/cme/type")
@RequiredArgsConstructor
public class CTypeController {

	private final CTypeService typeService;
	
	@GetMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchTypeList(
			@RequestParam(required = false) String filter,
            CType type
    ) {
		ResponseTemplate rt = typeService.searchTypeList(type, filter);
		return ResponseUtil.response(rt);
	}
    @GetMapping(value = "/group-code", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchGroupCode(
    ) {
		ResponseTemplate rt = typeService.searchGroupCode();
		return ResponseUtil.response(rt);
	}
	@PostMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> saveTypeList(
			@RequestBody List<CType> body
    ) {
		ResponseTemplate rt = typeService.saveTypeList(body);

		return ResponseUtil.response(rt);
	}
}