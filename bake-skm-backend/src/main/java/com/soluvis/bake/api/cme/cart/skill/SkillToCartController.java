package com.soluvis.bake.api.cme.cart.skill;

import com.soluvis.bake.api.cme.cart.skill.vo.SkillToCartRequest;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.ResponseUtil;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/cme/skill-cart/skill")
@RequiredArgsConstructor
public class SkillToCartController {
    private final static Logger logger = LoggerFactory.getLogger(SkillToCartController.class);

	private final SkillToCartService skillToCartService;
	
    @GetMapping(value = "/{id}", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchSkillToCart(HttpServletRequest request,
            @PathVariable Long id) {
		ResponseTemplate rt = skillToCartService.searchSkillToCart(id);
		return ResponseUtil.response(rt);
	}
	@PostMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> addSkillToCart(HttpServletRequest request,
			@RequestBody SkillToCartRequest body) {
        logger.info("{}", body);
		ResponseTemplate rt = skillToCartService.saveSkillToCart(body);

		return ResponseUtil.response(rt);
	}
}