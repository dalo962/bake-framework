package com.soluvis.bake.api.system.commoncode;

import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.ResponseUtil;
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
@RequestMapping("/api/v1/system/common-code")
@RequiredArgsConstructor
public class CommonCodeController {

    private static final Logger logger = LoggerFactory.getLogger(CommonCodeController.class);

    private final CommonCodeService commonCodeService;

    @GetMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchCommonCodeList(
            @RequestParam(required = false, defaultValue = "") String groupCd,
            @RequestParam(required = false, defaultValue = "") String useYn,
            @RequestParam(required = false, defaultValue = "") String filter
    ) {
        Map<String, Object> params = new HashMap<>();
        params.put("groupCd", groupCd);
        params.put("useYn", useYn);
        params.put("filter", filter);

        ResponseTemplate rt = commonCodeService.searchCommonCodeList(params);
        logger.info("{}", rt);
        return ResponseUtil.response(rt);
    }

    @PostMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> saveCommonCodeList(
            @RequestBody List<CommonCode> body
    ) {
        ResponseTemplate rt = commonCodeService.saveCommonCodeList(body);
        return ResponseUtil.response(rt);
    }

    @GetMapping(value = "/group", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchCodeGroupList(
    ) {
        ResponseTemplate rt = commonCodeService.searchCodeGroupList();
        return ResponseUtil.response(rt);
    }
}