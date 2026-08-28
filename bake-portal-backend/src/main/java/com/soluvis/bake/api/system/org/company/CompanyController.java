package com.soluvis.bake.api.system.org.company;

import com.soluvis.bake.api.system.org.OrgService;
import com.soluvis.bake.api.system.org.vo.Org;
import com.soluvis.bake.api.system.org.vo.OrgReqVO;
import com.soluvis.bake.core.common.ResponseTemplate;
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
@RequestMapping("/api/v1/system/org/company")
@RequiredArgsConstructor
public class CompanyController {

    private static final Logger logger = LoggerFactory.getLogger(CompanyController.class);

    private final CompanyService companyService;
    private final SessionUtils sessionUtils;

    @GetMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchCompanyList(
    ) {
        Map<String, Object> params = new HashMap<>();

        ResponseTemplate rt = companyService.searchCompanyList(params);
        logger.info("{}", rt);
        return ResponseUtil.response(rt);
    }

    @GetMapping(value = "/{id}", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchCompanyList(
            @PathVariable long id
    ) {
        Map<String, Object> params = new HashMap<>();
        params.put("id", id);
        ResponseTemplate rt = companyService.searchCompanyList(params);
        logger.info("{}", rt);
        return ResponseUtil.response(rt);
    }

    @PostMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> addCompany(
            @RequestBody Org body
    ) {
        ResponseTemplate rt = companyService.addCompany(body);
        return ResponseUtil.response(rt);
    }

    @DeleteMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> removeCompany(
            @RequestBody List<Org> body
    ) {
        ResponseTemplate rt = companyService.removeCompany(body);
        return ResponseUtil.response(rt);
    }
}