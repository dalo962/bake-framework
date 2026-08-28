package com.soluvis.bake.api.system.auth;

import com.soluvis.bake.api.system.auth.vo.Auth;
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
@RequestMapping("/api/v1/system/auth")
@RequiredArgsConstructor
public class AuthController {
    private final static Logger logger = LoggerFactory.getLogger(AuthController.class);

    private final AuthService authService;

    @GetMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchDnList(
            @RequestParam(required = false) String filter,
            Auth params
    ) {
        logger.info("params {}", params);
        ResponseTemplate rt = authService.searchAuthList(params, filter);
        return ResponseUtil.response(rt);
    }

    @GetMapping(value = "/{id}", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchAuth(
            @PathVariable Long id
    ) {
        Auth params = new Auth();
        params.setId(id);
        ResponseTemplate rt = authService.searchAuth(params);
        return ResponseUtil.response(rt);
    }

    @PostMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> addAuth(
            @RequestBody Auth body
    ) {
        ResponseTemplate rt = authService.addAuth(body);

        return ResponseUtil.response(rt);
    }

    @PutMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> updateAuth(
            @RequestBody Auth body
    ) {
        ResponseTemplate rt = authService.updateAuth(body);

        return ResponseUtil.response(rt);
    }

    @DeleteMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> removeAuth(
            @RequestBody List<Auth> body
    ) {
        ResponseTemplate rt = authService.removeAuth(body);

        return ResponseUtil.response(rt);
    }

    @GetMapping(value = "/child/menu", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchChildMenu(
            @RequestParam Long authId
    ) {
        ResponseTemplate rt = authService.searchChildMenu(authId);
        return ResponseUtil.response(rt);
    }

    @GetMapping(value = "/application/{id}", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchApplicationAuth(
            @PathVariable Long id
    ) {
        ResponseTemplate rt = authService.searchApplicationAuth(id);
        return ResponseUtil.response(rt);
    }
}