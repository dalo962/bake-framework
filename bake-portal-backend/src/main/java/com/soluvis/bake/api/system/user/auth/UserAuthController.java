package com.soluvis.bake.api.system.user.auth;

import com.soluvis.bake.api.system.user.User;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.ResponseUtil;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/system/user/auth")
@RequiredArgsConstructor
public class UserAuthController {

    private final UserAuthService userAuthService;

    @GetMapping(value = "/me", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchMyAuth(
    ) {
        ResponseTemplate rt = userAuthService.searchMyAuth();
        return ResponseUtil.response(rt);
    }

    @GetMapping(value = "/{userId}", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchUserAuth(
            @PathVariable Long userId
    ) {
        ResponseTemplate rt = userAuthService.searchUserAuth(userId);
        return ResponseUtil.response(rt);
    }

    @PutMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> changeUserAuth(
            @RequestBody UserAuth body
    ) {
        ResponseTemplate rt = userAuthService.changeUserAuth(body);
        return ResponseUtil.response(rt);
    }
}