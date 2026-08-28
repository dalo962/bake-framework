package com.soluvis.bake.api.skillmanagement.unit;

import com.soluvis.bake.api.skillmanagement.common.vo.SMUserSearchRequest;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.ResponseUtil;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/skill-management/unit")
@RequiredArgsConstructor
public class SMUnitController {
    private final static Logger logger = LoggerFactory.getLogger(SMUnitController.class);

    private final SMUnitService smUnitService;

    @GetMapping(value = "/user", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchUserList (
            SMUserSearchRequest params
    ) {
        ResponseTemplate rt = smUnitService.searchUserList(params);

        return ResponseUtil.response(rt);
    }

    @GetMapping(value = "/person/skill/{id}", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchPersonSkillList(
            @PathVariable Long id
    ) {
        ResponseTemplate rt = smUnitService.searchPersonSkillList(id);

        return ResponseUtil.response(rt);
    }

    @PostMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> addSkillList(
            @RequestBody SMUnitRequest unitRequest
    ) {
        ResponseTemplate rt = smUnitService.addSkillList(unitRequest.getSkillList(), unitRequest.getUserList());

        return ResponseUtil.response(rt);
    }

    @DeleteMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> removeSkillList(
            @RequestBody SMUnitRequest unitRequest
    ) {
        ResponseTemplate rt = smUnitService.removeSkillList(unitRequest.getSkillList(), unitRequest.getUserList());

        return ResponseUtil.response(rt);
    }
}