package com.soluvis.bake.api.cme.skill;

import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.ResponseUtil;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/cme/skill")
@RequiredArgsConstructor
public class SkillController {
    private final static Logger logger = LoggerFactory.getLogger(SkillController.class);

	private final SkillService skillService;
	
	@GetMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchSkillList(
			@RequestParam(required = false) String filter, Skill params
    ) {
		ResponseTemplate rt = skillService.searchSkillList(params, filter);

		return ResponseUtil.response(rt);
	}
    @GetMapping(value = "/{id}", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchSkill(
            @PathVariable Long id
    ) {
        Skill params = new Skill();
        params.setDbid(id);
		ResponseTemplate rt = skillService.searchSkill(params);
		return ResponseUtil.response(rt);
	}
	@PostMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> addSkill(
			@RequestBody Skill body
    ) {
		ResponseTemplate rt = skillService.addSkill(body);

		return ResponseUtil.response(rt);
	}
    @PutMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> updateSkill(
			@RequestBody Skill body
    ) {
		ResponseTemplate rt = skillService.updateSkill(body);

        return ResponseUtil.response(rt);
	}
    @DeleteMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> removeSkill(
			@RequestBody List<Skill> body
    ) {
		ResponseTemplate rt = skillService.removeSkill(body);

        return ResponseUtil.response(rt);
	}
}