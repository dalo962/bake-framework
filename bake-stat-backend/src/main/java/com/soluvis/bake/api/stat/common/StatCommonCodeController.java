package com.soluvis.bake.api.stat.common;

import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.ResponseUtil;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/stat/common-code")
@RequiredArgsConstructor
public class StatCommonCodeController {

    private static final Logger logger = LoggerFactory.getLogger(StatCommonCodeController.class);

    private final StatCommonCodeService statCommonCodeService;

    @GetMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchCommonCodeList(
            @RequestParam(required = false, defaultValue = "") String groupCode,
            @RequestParam(required = false, defaultValue = "") String filter
    ) {
        Map<String, Object> params = new HashMap<>();
        params.put("groupCode", groupCode);
        params.put("filter", filter);

        ResponseTemplate rt = statCommonCodeService.searchStatCommonCodeList(params);
        logger.info("{}", rt);
        return ResponseUtil.response(rt);
    }

    @GetMapping(value = "/agent-status/private", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchAgentStatusListPrivate(
    ) {
        ResponseTemplate rt = statCommonCodeService.searchAgentStatusPrivate();
        logger.info("{}", rt);
        return ResponseUtil.response(rt);
    }

    @PostMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> saveCommonCodeList(
            @RequestBody List<StatCommonCode> body
    ) {
        ResponseTemplate rt = statCommonCodeService.saveStatCommonCodeList(body);
        return ResponseUtil.response(rt);
    }

    @GetMapping(value = "/group", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchCodeGroupList(
    ) {
        ResponseTemplate rt = statCommonCodeService.searchCodeGroupList();
        return ResponseUtil.response(rt);
    }
}