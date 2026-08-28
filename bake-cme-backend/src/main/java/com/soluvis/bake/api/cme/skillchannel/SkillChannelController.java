package com.soluvis.bake.api.cme.skillchannel;

import com.soluvis.bake.api.cme.skillchannel.vo.SkillChannel;
import com.soluvis.bake.api.cme.skillchannel.vo.SkillToSkillChannelRequest;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.ResponseUtil;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/cme/skill-channel")
@RequiredArgsConstructor
public class SkillChannelController {
    private final static Logger logger = LoggerFactory.getLogger(SkillChannelController.class);

	private final SkillChannelService skillChannelService;
	
	@GetMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchSkillChannelList(
			@RequestParam(required = false) String filter,
            SkillChannel params
    ) {
		ResponseTemplate rt = skillChannelService.searchSkillChannelList(params, filter);

		return ResponseUtil.response(rt);
	}
    @GetMapping(value = "/{id}", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchSkillChannel(
            @PathVariable Long id
    ) {
        SkillChannel params = new SkillChannel();
        params.setDbid(id);
		ResponseTemplate rt = skillChannelService.searchSkillChannel(params);
		return ResponseUtil.response(rt);
	}

	@PostMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> addSkillChannel(
			@RequestBody SkillChannel body
    ) {
		ResponseTemplate rt = skillChannelService.addSkillChannel(body);

		return ResponseUtil.response(rt);
	}
    @PutMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> updateSkillChannel(
			@RequestBody SkillChannel body
    ) {
		ResponseTemplate rt = skillChannelService.updateSkillChannel(body);

        return ResponseUtil.response(rt);
	}
    @DeleteMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> removeSkillChannel(
			@RequestBody List<SkillChannel> body
    ) {
		ResponseTemplate rt = skillChannelService.removeSkillChannel(body);

        return ResponseUtil.response(rt);
	}

    @GetMapping(value = "/skill", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchSkillChannelSkill(
            @RequestParam Long id
    ) {
		ResponseTemplate rt = skillChannelService.searchSkillChannelSkill(id);
		return ResponseUtil.response(rt);
	}
    @PostMapping(value = "/skill", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> addSkillToSkillChannel(
			@RequestBody SkillToSkillChannelRequest body
    ) {
		ResponseTemplate rt = skillChannelService.addSkillToSkillChannel(body);

		return ResponseUtil.response(rt);
	}
    @DeleteMapping(value = "/skill", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> removeSkillToSkillChannel(
			@RequestBody SkillToSkillChannelRequest body
    ) {
		ResponseTemplate rt = skillChannelService.removeSkillToSkillChannel(body);

		return ResponseUtil.response(rt);
	}
}