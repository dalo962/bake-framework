package com.soluvis.bake.api.system.program;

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
@RequestMapping("/api/v1/system/program")
@RequiredArgsConstructor
public class ProgramController {

    private static final Logger logger = LoggerFactory.getLogger(ProgramController.class);

    private final ProgramService programService;

    /**
     * 메서드 설명	: 프로그램 목록 조회
     *
     * @Method Name : searchProgramList
     * @date : 2025. 11. 14.
     * @author : kriverds
     * @version : 1.0
     * ----------------------------------------
     * @notify
     *
     */
    @GetMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchProgramList(
            @RequestParam Long applicationId,
            @RequestParam(required = false, defaultValue = "") String progCd,
            @RequestParam(required = false, defaultValue = "") String filter
    ) {
        logger.info("{}", filter);
        Map<String, Object> params = new HashMap<>();
        params.put("applicationId", applicationId);
        params.put("progCd", progCd);
        params.put("filter", filter);

        ResponseTemplate rt = programService.searchProgramList(params);

        logger.info("{}", rt);
        return ResponseUtil.response(rt);
    }

    @PostMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> saveProgramList(
            @RequestBody List<Program> body
    ) {
        ResponseTemplate rt = programService.saveProgramList(body);
        return ResponseUtil.response(rt);
    }
}