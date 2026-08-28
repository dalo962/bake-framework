package com.soluvis.bake.api.collect.event;

import com.soluvis.bake.api.system.application.Application;
import com.soluvis.bake.api.system.application.ApplicationService;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.ResponseUtil;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/event/log")
@RequiredArgsConstructor
public class EventLogController {
    private final static Logger logger = LoggerFactory.getLogger(EventLogController.class);

    private final EventLogService eventLogService;

    @PostMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> saveEventLog(
            HttpServletRequest request,
            @RequestBody EventLog body
    ) {
        body.setIp(request.getRemoteAddr());
        ResponseTemplate rt = eventLogService.saveEventLog(body);
        return ResponseUtil.response(rt);
    }
}