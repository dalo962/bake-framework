package com.soluvis.bake.api.stat.search;

import com.soluvis.bake.api.stat.search.vo.SkillOrgSearchRequest;
import com.soluvis.bake.api.stat.search.vo.SkillSearchRequest;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.ResponseUtil;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/stat/search")
@RequiredArgsConstructor
public class StatSearchController {

    private static final Logger logger = LoggerFactory.getLogger(StatSearchController.class);

    private final StatSearchService statSearchService;

    @GetMapping(value = "/skill", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchSkill(
            SkillSearchRequest params
    ) {
        ResponseTemplate rt = statSearchService.searchSkill(params);
        logger.info("{}", rt);
        return ResponseUtil.response(rt);
    }
    @PostMapping(value = "/skill/user", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchUserSkill(
            @RequestBody SkillSearchRequest params
    ) {
        ResponseTemplate rt = statSearchService.searchUserSkill(params);
        logger.info("{}", rt);
        return ResponseUtil.response(rt);
    }
    @PostMapping(value = "/skill/org", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchSkillOrg(
            @RequestBody SkillOrgSearchRequest params
    ) {
        ResponseTemplate rt = statSearchService.searchSkillOrg(params);
        logger.info("{}", rt);
        return ResponseUtil.response(rt);
    }

    @GetMapping(value = "/tenant", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchTenant(
    ) {
        ResponseTemplate rt = statSearchService.searchTenantList();
        logger.info("{}", rt);
        return ResponseUtil.response(rt);
    }
}