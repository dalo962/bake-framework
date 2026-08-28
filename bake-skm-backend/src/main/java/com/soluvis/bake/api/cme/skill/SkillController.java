package com.soluvis.bake.api.cme.skill;

import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.ResponseUtil;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/cme/skill")
@RequiredArgsConstructor
public class SkillController {
    private final static Logger logger = LoggerFactory.getLogger(SkillController.class);

    private final SkillService skillService;

    @GetMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchSkillList(
            @RequestParam(required = false) String filter,
            Skill params
    ) {
        ResponseTemplate rt = skillService.searchSkillList(params, filter);

        return ResponseUtil.response(rt);
    }
}