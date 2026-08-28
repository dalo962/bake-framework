package com.soluvis.bake.api.system.org;

import com.soluvis.bake.api.system.org.vo.Org;
import com.soluvis.bake.api.system.org.vo.OrgReqVO;
import com.soluvis.bake.api.system.org.vo.OrgSearchRequest;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.ResponseUtil;
import com.soluvis.bake.core.util.SessionUtils;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/system/org")
@RequiredArgsConstructor
public class OrgController {

    private static final Logger logger = LoggerFactory.getLogger(OrgController.class);

    private final OrgService orgService;
    private final SessionUtils sessionUtils;

    @GetMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchOrgListExcludeCompany(
            OrgSearchRequest params
    ) {
        ResponseTemplate rt = orgService.searchOrgList(params);

        logger.info("{}", rt);
        return ResponseUtil.response(rt);
    }

    @PostMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> saveOrgList(
            @RequestBody OrgReqVO body
    ) {
        ResponseTemplate rt = orgService.saveOrgList(body);
        return ResponseUtil.response(rt);
    }

    @GetMapping(value = "/{id}", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchOrgOne(
            @PathVariable long id
    ) {
        OrgSearchRequest params = new OrgSearchRequest();
        params.setId(id);
        ResponseTemplate rt = orgService.searchOrgOne(params);
        logger.info("{}", rt);
        return ResponseUtil.response(rt);
    }

    @PostMapping(value = "/{id}", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> updateOrgDetail(
            @PathVariable long id,
            @RequestBody Org body
    ) {
        ResponseTemplate rt = orgService.updateOrgDetail(id, body);
        return ResponseUtil.response(rt);
    }
}