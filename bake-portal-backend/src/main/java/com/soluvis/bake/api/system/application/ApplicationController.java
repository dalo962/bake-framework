package com.soluvis.bake.api.system.application;

import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.ResponseUtil;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/system/application")
@RequiredArgsConstructor
public class ApplicationController {
    private final static Logger logger = LoggerFactory.getLogger(ApplicationController.class);

    private final ApplicationService applicationService;

    @GetMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchApplicationList(
            @RequestParam(required = false) String filter, Application params
    ) {
        ResponseTemplate rt = applicationService.searchApplicationList(params, filter);

        return ResponseUtil.response(rt);
    }

    @GetMapping(value = "/{id}", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchApplication(
            @PathVariable Long id
    ) {
        Application params = new Application();
        params.setId(id);
        ResponseTemplate rt = applicationService.searchApplication(params);
        return ResponseUtil.response(rt);
    }

    @GetMapping(value = "/me", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchOwnApplicationList(
    ) {
        ResponseTemplate rt = applicationService.searchOwnApplicationList();

        return ResponseUtil.response(rt);
    }

    @GetMapping(value = "/exclude/{userId}", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchApplicationExcludeList(
            @PathVariable Long userId,
            @RequestParam(required = false) String filter
    ) {
        ResponseTemplate rt = applicationService.searchApplicationExcludeList(userId, filter);

        return ResponseUtil.response(rt);
    }

    @PostMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> addApplication(
            @RequestBody Application body
    ) {
        ResponseTemplate rt = applicationService.addApplication(body);

        return ResponseUtil.response(rt);
    }

    @PutMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> updateApplication(
            @RequestBody Application body
    ) {
        ResponseTemplate rt = applicationService.updateApplication(body);

        return ResponseUtil.response(rt);
    }

    @DeleteMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> removeApplication(
            @RequestBody List<Application> body
    ) {
        ResponseTemplate rt = applicationService.removeApplication(body);

        return ResponseUtil.response(rt);
    }
}