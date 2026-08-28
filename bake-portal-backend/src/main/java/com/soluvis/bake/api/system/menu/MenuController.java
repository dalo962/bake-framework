package com.soluvis.bake.api.system.menu;

import com.soluvis.bake.api.system.menu.vo.AuthGroupMap;
import com.soluvis.bake.api.system.menu.vo.Menu;
import com.soluvis.bake.api.system.menu.vo.MenuReqVO;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.security.SessionUser;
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
@RequestMapping("/api/v1/system/menu")
@RequiredArgsConstructor
public class MenuController {

    private static final Logger logger = LoggerFactory.getLogger(MenuController.class);

    private final MenuService menuService;
    private final SessionUtils sessionUtils;

    /**
     * 메서드 설명	: 메뉴 목록 조회
     *
     * @Method Name : menuList
     * @date : 2025. 11. 13.
     * @author : kriverds
     * @version : 1.0
     * ----------------------------------------
     * @notify
     *
     */
    @GetMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchMenuList(
            @RequestParam Long applicationId,
            @RequestParam(required = false, defaultValue = "") String progCd,
            @RequestParam(required = false, defaultValue = "hierarchy") String returnType,
            @RequestParam(required = false, defaultValue = "true") boolean menuOpen,
            @RequestParam(required = false, defaultValue = "") List<Long> menuIds
    ) {
        Map<String, Object> params = new HashMap<>();
        params.put("applicationId", applicationId);
        params.put("progCd", progCd);
        params.put("returnType", returnType);
        params.put("menuOpen", menuOpen);
        params.put("menuIds", menuIds);

        ResponseTemplate rt = menuService.searchMenuList(params);
        logger.info("{}", rt);
        return ResponseUtil.response(rt);
    }

    @PostMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> saveMenuList(
            @RequestBody MenuReqVO body
    ) {
        ResponseTemplate rt = menuService.saveMenuList(body);
        return ResponseUtil.response(rt);
    }

    /**
     * 메서드 설명	: 프로그램 설정 조회
     *
     * @Method Name : menuOne
     * @date : 2025. 11. 13.
     * @author : kriverds
     * @version : 1.0
     * ----------------------------------------
     * @notify
     *
     */
    @GetMapping(value = "/{id}", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchMenuOne(
            @PathVariable long id
    ) {
        Map<String, Object> params = new HashMap<>();
        params.put("menuId", id);

        ResponseTemplate rt = menuService.searchMenuOne(params);
        logger.info("{}", rt);
        return ResponseUtil.response(rt);
    }

    @PostMapping(value = "/{id}", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> updateMenuDetail(
            @PathVariable long id,
            @RequestBody Menu body
    ) {
        ResponseTemplate rt = menuService.updateMenuDetail(id, body);
        return ResponseUtil.response(rt);
    }

    /**
     * 메서드 설명	: 권한 그룹 설정 조회
     *
     * @Method Name : authGroupMenuList
     * @date : 2025. 11. 13.
     * @author : kriverds
     * @version : 1.0
     * ----------------------------------------
     * @notify
     *
     */
    @GetMapping(value = "/auth/group", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchAuthGroupList(
            @RequestParam long menuId
    ) {
        Map<String, Object> params = new HashMap<>();
        params.put("menuId", menuId);

        ResponseTemplate rt = menuService.searchAuthGroupMenuList(params);
        logger.info("{}", rt);
        return ResponseUtil.response(rt);
    }

    @PostMapping(value = "/auth/group", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> saveAuthGroupMenuList(
            @RequestBody List<AuthGroupMap> body
    ) {
        ResponseTemplate rt = menuService.saveAuthGroupMenuList(body);
        return ResponseUtil.response(rt);
    }

    /**
     * 메서드 설명	: 프레임 사이드바 메뉴 리스트
     *
     * @Method Name : sideMenuList
     * @date : 2025. 11. 13.
     * @author : kriverds
     * @version : 1.0
     * ----------------------------------------
     * @notify
     *
     */
    @GetMapping(value = "/auth", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchSideMenuList(
            @RequestParam Long applicationId
    ) {
        ResponseTemplate rt = menuService.searchAuthorizedMenuList(applicationId);
        logger.info("{}", rt);
        return ResponseUtil.response(rt);
    }
}