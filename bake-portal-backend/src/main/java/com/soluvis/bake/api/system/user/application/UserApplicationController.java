package com.soluvis.bake.api.system.user.application;

import com.soluvis.bake.api.system.user.application.vo.ApplicationToUserRequest;
import com.soluvis.bake.api.system.user.application.vo.UserApplication;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.ResponseUtil;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/system/user/application")
@RequiredArgsConstructor
public class UserApplicationController {

    private final UserApplicationService userApplicationService;

    @GetMapping(value = "/{userId}", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchUserApplication(
            @PathVariable Long userId
    ) {
        ResponseTemplate rt = userApplicationService.searchUserApplication(userId);
        return ResponseUtil.response(rt);
    }

    @PostMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> addUserApplication(
            @RequestBody ApplicationToUserRequest body
    ) {
        ResponseTemplate rt = userApplicationService.addUserApplication(body);

        return ResponseUtil.response(rt);
    }

    @PutMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> changeUserApplication(
            @RequestBody UserApplication body
    ) {
        ResponseTemplate rt = userApplicationService.changeUserApplication(body);

        return ResponseUtil.response(rt);
    }

    @DeleteMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> removeUserApplication(
            @RequestBody ApplicationToUserRequest body
    ) {
        ResponseTemplate rt = userApplicationService.removeUserApplication(body);

        return ResponseUtil.response(rt);
    }
}