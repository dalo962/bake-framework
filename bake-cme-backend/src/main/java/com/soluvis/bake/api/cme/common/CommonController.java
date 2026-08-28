package com.soluvis.bake.api.cme.common;

import com.soluvis.bake.api.cme.common.vo.Annex;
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
@RequestMapping("/api/v1/cme/common")
@RequiredArgsConstructor
public class CommonController {
    private final static Logger logger = LoggerFactory.getLogger(CommonController.class);

	private final CommonService commonService;
	
	@GetMapping(value = "/type", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchType(
			@RequestParam String groupCode
    ) {
		ResponseTemplate rt = commonService.searchType(groupCode);

		return ResponseUtil.response(rt);
	}

    @GetMapping(value = "/dependency/{id}", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchDependency(
			@PathVariable Long id
    ) {
        logger.info("{}", id);
		ResponseTemplate rt = commonService.searchDependency(id);

		return ResponseUtil.response(rt);
	}
    
    @GetMapping(value = "/annex/{id}", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchAnnex(
			@PathVariable Long id
    ) {
		ResponseTemplate rt = commonService.searchAnnex(id);

		return ResponseUtil.response(rt);
	}
    @PostMapping(value = "/annex/{id}", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> addAnnex(
			@PathVariable Long id,
            @RequestBody Annex annex
    ) {
        annex.setDbid(id);
		ResponseTemplate rt = commonService.saveAnnex(annex);

		return ResponseUtil.response(rt);
	}
    @DeleteMapping(value = "/annex", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> removeAnnex(
            @RequestBody List<Annex> annex
    ) {
		ResponseTemplate rt = commonService.removeAnnex(annex);

		return ResponseUtil.response(rt);
	}
}