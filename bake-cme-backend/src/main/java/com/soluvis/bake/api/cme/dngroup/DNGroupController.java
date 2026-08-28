package com.soluvis.bake.api.cme.dngroup;

import com.soluvis.bake.api.cme.dngroup.vo.DNGroup;
import com.soluvis.bake.api.cme.dngroup.vo.DNToDNGroupRequest;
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
@RequestMapping("/api/v1/cme/dn-group")
@RequiredArgsConstructor
public class DNGroupController {
    private final static Logger logger = LoggerFactory.getLogger(DNGroupController.class);

	private final DNGroupService dnGroupService;
	
	@GetMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchDNGroupList(
			@RequestParam(required = false) String filter,
            DNGroup params
    ) {
		ResponseTemplate rt = dnGroupService.searchDNGroupList(params, filter);

		return ResponseUtil.response(rt);
	}
    @GetMapping(value = "/{id}", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchDNGroup(
            @PathVariable Long id
    ) {
        DNGroup params = new DNGroup();
        params.setDbid(id);
		ResponseTemplate rt = dnGroupService.searchDNGroup(params);
		return ResponseUtil.response(rt);
	}

	@PostMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> addDNGroup(
			@RequestBody DNGroup body
    ) {
		ResponseTemplate rt = dnGroupService.addDNGroup(body);

		return ResponseUtil.response(rt);
	}
    @PutMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> updateDNGroup(
			@RequestBody DNGroup body
    ) {
		ResponseTemplate rt = dnGroupService.updateDNGroup(body);

        return ResponseUtil.response(rt);
	}
    @DeleteMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> removeDNGroup(
			@RequestBody List<DNGroup> body
    ) {
		ResponseTemplate rt = dnGroupService.removeDNGroup(body);

        return ResponseUtil.response(rt);
	}

    @GetMapping(value = "/dn", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchDNGroupDN(
            @RequestParam Long id
    ) {
		ResponseTemplate rt = dnGroupService.searchDNGroupDN(id);
		return ResponseUtil.response(rt);
	}
    @PostMapping(value = "/dn", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> addDNToDNGroup(
			@RequestBody DNToDNGroupRequest body
    ) {
		ResponseTemplate rt = dnGroupService.addDNToDNGroup(body);

		return ResponseUtil.response(rt);
	}
    @DeleteMapping(value = "/dn", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> removeDNToDNGroup(
			@RequestBody DNToDNGroupRequest body
    ) {
		ResponseTemplate rt = dnGroupService.removeDNToDNGroup(body);

		return ResponseUtil.response(rt);
	}
}