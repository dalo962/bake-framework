package com.soluvis.bake.api.system.org.user;

import com.soluvis.bake.api.system.org.company.CompanyService;
import com.soluvis.bake.api.system.org.user.vo.OrgUserReqVO;
import com.soluvis.bake.api.system.org.user.vo.OrgUserSearchRequest;
import com.soluvis.bake.api.system.org.vo.Org;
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
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/system/org/user")
@RequiredArgsConstructor
public class OrgUserController {

    private static final Logger logger = LoggerFactory.getLogger(OrgUserController.class);

    private final OrgUserService orgUserService;
    private final SessionUtils sessionUtils;

    @GetMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchOrgUserList(
            OrgUserSearchRequest request
    ) {
        ResponseTemplate rt = orgUserService.searchOrgUserList(request);
        logger.info("{}", rt);
        return ResponseUtil.response(rt);
    }

    @PutMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> saveOrgUserList(
            @RequestBody OrgUserReqVO body
    ) {
        ResponseTemplate rt = orgUserService.saveOrgUserList(body);
        logger.info("{}", rt);
        return ResponseUtil.response(rt);
    }

    @DeleteMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> removeOrgUser(
            @RequestBody OrgUserReqVO body
    ) {
        ResponseTemplate rt = orgUserService.removeOrgUser(body);
        return ResponseUtil.response(rt);
    }
}