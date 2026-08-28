package com.soluvis.bake.api.system.user;

import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.ResponseUtil;
import com.soluvis.bake.core.util.SessionUtils;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/system/user")
@RequiredArgsConstructor
public class UserController {

    private static final Logger logger = LoggerFactory.getLogger(UserController.class);

    private final UserService userService;
    private final SessionUtils sessionUtils;

    @GetMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchUserList(
            @RequestParam(required = false, defaultValue = "") List<Long> orgIdList,
            @RequestParam(required = false, defaultValue = "") String filter
    ) {
        ResponseTemplate rt = userService.searchUserList(orgIdList, filter);
        logger.info("{}", rt);
        return ResponseUtil.response(rt);
    }

    @GetMapping(value = "/{userId}", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchUser(
            @PathVariable Long userId
    ) {
        ResponseTemplate rt = userService.searchUser(userId);
        logger.info("{}", rt);
        return ResponseUtil.response(rt);
    }

}