package com.soluvis.bake.api.system.log;

import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.ResponseUtil;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/system/error-log")
@RequiredArgsConstructor
public class ErrorLogController {

    private final ErrorLogService errorLogService;

    @GetMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchErrorLogList(
            @RequestParam String startDate,
            @RequestParam String endDate,
            @RequestParam(required = false, defaultValue = "") String filter
    ) {
        Map<String, Object> params = new HashMap<>();
        params.put("startDate", startDate);
        params.put("endDate", endDate);
        params.put("filter", filter);

        ResponseTemplate rt = errorLogService.searchErrorLogList(params);
        return ResponseUtil.response(rt);
    }

    @DeleteMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> removeErrorLog(
            @RequestBody List<ErrorLog> list
    ) {
        ResponseTemplate rt = errorLogService.removeErrorLog(list);
        return ResponseUtil.response(rt);
    }

    @DeleteMapping(value = "/all", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> removeAllErrorLog(
    ) {
        ResponseTemplate rt = errorLogService.removeAllErrorLog();
        return ResponseUtil.response(rt);
    }
}