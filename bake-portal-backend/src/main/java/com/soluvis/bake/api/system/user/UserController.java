package com.soluvis.bake.api.system.user;

import com.soluvis.bake.api.system.user.application.vo.ApplicationToUserRequest;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.ResponseUtil;
import com.soluvis.bake.core.util.SessionUtils;
import jakarta.servlet.http.HttpServletRequest;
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
        User user = new User();
        user.setId(userId);
        ResponseTemplate rt = userService.searchUser(user);
        logger.info("{}", rt);
        return ResponseUtil.response(rt);
    }

    @PostMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> addUser(
            @RequestBody User body
    ) {
        logger.info("{}", body);
        ResponseTemplate rt = userService.addUser(body);
        return ResponseUtil.response(rt);
    }

    @PutMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> updateUser(
            @RequestBody User body
    ) {
        logger.info("{}", body);
        ResponseTemplate rt = userService.updateUser(body);
        return ResponseUtil.response(rt);
    }

    @DeleteMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> deleteUser(
            @RequestBody List<User> params
    ) {
        ResponseTemplate rt = userService.removeUser(params);
        return ResponseUtil.response(rt);
    }


}