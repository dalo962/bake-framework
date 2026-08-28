package com.soluvis.bake.api.skillmanagement.history;

import com.soluvis.bake.api.skillmanagement.history.vo.SMHistorySearchRequest;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.ResponseUtil;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/skill-management/history")
@RequiredArgsConstructor
public class SMHistoryController {
    private final static Logger logger = LoggerFactory.getLogger(SMHistoryController.class);

    private final SMHistoryService smHistoryService;

    @GetMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchHistoryList (
            SMHistorySearchRequest params
    ) {
        ResponseTemplate rt = smHistoryService.searchHistoryList(params);

        return ResponseUtil.response(rt);
    }

    @GetMapping(value = "/detail/{id}", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchHistoryDetail (
            @PathVariable Long id
    ) {
        ResponseTemplate rt = smHistoryService.searchHistoryDetail(id);

        return ResponseUtil.response(rt);
    }
}