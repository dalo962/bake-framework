package com.soluvis.bake.api.stat.setting;

import com.soluvis.bake.api.stat.common.StatCommonCode;
import com.soluvis.bake.api.stat.common.StatCommonCodeService;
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
@RequestMapping("/api/v1/stat/setting/user")
@RequiredArgsConstructor
public class UserSettingController {

    private static final Logger logger = LoggerFactory.getLogger(UserSettingController.class);

    private final UserSettingService userSettingService;

    @GetMapping(value = "/agent-status/color", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchAgentStatusColorList(
    ) {
        ResponseTemplate rt = userSettingService.searchAgentStatusColorList();
        return ResponseUtil.response(rt);
    }

    @GetMapping(value = "/agent-status/threshold", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchAgentStatusThresholdList(
    ) {
        ResponseTemplate rt = userSettingService.searchAgentStatusThresholdList();
        return ResponseUtil.response(rt);
    }

    @PostMapping(value = "/agent-status", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> saveAgentStatusColorList(
            @RequestBody List<UserSetting> body
    ) {
        ResponseTemplate rt = userSettingService.saveAgentStatusList(body);
        return ResponseUtil.response(rt);
    }
}