package com.soluvis.bake.api.system.user.org;

import com.soluvis.bake.api.system.user.org.vo.UserOrgAuthReqVO;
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
@RequestMapping("/api/v1/system/user/org/auth")
@RequiredArgsConstructor
public class UserOrgAuthController {

    private static final Logger logger = LoggerFactory.getLogger(UserOrgAuthController.class);

    private final UserOrgAuthService userOrgAuthService;
    private final SessionUtils sessionUtils;

    @GetMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchUserOrgAuthList(
            @RequestParam(required = false) Long id
    ) {
        ResponseTemplate rt = userOrgAuthService.searchUserOrgAuthList(id);
        logger.info("{}", rt);
        return ResponseUtil.response(rt);
    }

    @PostMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> saveUserOrgAuthList(
            @RequestBody UserOrgAuthReqVO body
    ) {
        ResponseTemplate rt = userOrgAuthService.saveUserOrgAuthList(body);
        logger.info("{}", rt);
        return ResponseUtil.response(rt);
    }

    @DeleteMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> removeUserOrgAuthList(
            @RequestBody UserOrgAuthReqVO body
    ) {
        ResponseTemplate rt = userOrgAuthService.removeUserOrgAuthList(body);
        return ResponseUtil.response(rt);
    }
}