package com.soluvis.bake.api.cme.cart;

import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.ResponseUtil;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/cme/skill-cart")
@RequiredArgsConstructor
public class SkillCartController {
    private final static Logger logger = LoggerFactory.getLogger(SkillCartController.class);

	private final SkillCartService skillCartService;
	
	@GetMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchSkillCartList(
			@RequestParam(required = false) String filter, SkillCart params
    ) {
		ResponseTemplate rt = skillCartService.searchSkillCartList(params, filter);

		return ResponseUtil.response(rt);
	}
    @GetMapping(value = "/{id}", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchSkillCart(
            @PathVariable Long id
    ) {
        SkillCart params = new SkillCart();
        params.setDbid(id);
		ResponseTemplate rt = skillCartService.searchSkillCart(params);
		return ResponseUtil.response(rt);
	}
	@PostMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> addSkillCart(
			@RequestBody SkillCart body
    ) {
		ResponseTemplate rt = skillCartService.addSkillCart(body);

		return ResponseUtil.response(rt);
	}
    @PutMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> updateSkillCart(
			@RequestBody SkillCart body
    ) {
		ResponseTemplate rt = skillCartService.updateSkillCart(body);

        return ResponseUtil.response(rt);
	}
    @DeleteMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> removeSkillCart(
			@RequestBody List<SkillCart> body
    ) {
		ResponseTemplate rt = skillCartService.removeSkillCart(body);

        return ResponseUtil.response(rt);
	}
}