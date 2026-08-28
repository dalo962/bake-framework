package com.soluvis.bake.api.cme.dn;

import com.soluvis.bake.api.cme.dn.vo.AddRangeDN;
import com.soluvis.bake.api.cme.dn.vo.DN;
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
@RequestMapping("/api/v1/cme/dn")
@RequiredArgsConstructor
public class DNController {
    private final static Logger logger = LoggerFactory.getLogger(DNController.class);

	private final DNService dnService;

	@GetMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchDnList(
			@RequestParam(required = false) String filter,
            DN params
    ) {
        logger.info("params {}", params);
		ResponseTemplate rt = dnService.searchDNList(params, filter);
		return ResponseUtil.response(rt);
	}
    @GetMapping(value = "/{id}", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchDN(
            @PathVariable Long id
    ) {
        DN params = new DN();
        params.setDbid(id);
		ResponseTemplate rt = dnService.searchDN(params);
		return ResponseUtil.response(rt);
	}
	@PostMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> addDN(
			@RequestBody DN body
    ) {
		ResponseTemplate rt = dnService.addDN(body);

		return ResponseUtil.response(rt);
	}
    @PutMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> updateDN(
			@RequestBody DN body
    ) {
		ResponseTemplate rt = dnService.updateDN(body);

        return ResponseUtil.response(rt);
	}
    @DeleteMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> removeDN(
			@RequestBody List<DN> body
    ) {
		ResponseTemplate rt = dnService.removeDN(body);

        return ResponseUtil.response(rt);
	}

    @PostMapping(value = "/range", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> addRangeDN(
			@RequestBody AddRangeDN body
    ) {
		ResponseTemplate rt = dnService.addRangeDN(body);

        return ResponseUtil.response(rt);
	}

    @GetMapping(value = "/child", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchChildDN(
            @RequestParam Long parentId
    ) {
		ResponseTemplate rt = dnService.searchChildDN(parentId);
		return ResponseUtil.response(rt);
	}
}