package com.soluvis.bake.api.cme.cswitch;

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
@RequestMapping("/api/v1/cme/switch")
@RequiredArgsConstructor
public class SwitchController {
    private final static Logger logger = LoggerFactory.getLogger(SwitchController.class);

	private final SwitchService switchService;
	
	@GetMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchSwitchList(
			@RequestParam(required = false) String filter,
            Switch params
    ) {
		ResponseTemplate rt = switchService.searchSwitchList(params, filter);

		return ResponseUtil.response(rt);
	}
    @GetMapping(value = "/{id}", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchSwitch(
            @PathVariable Long id
    ) {
        Switch params = new Switch();
        params.setDbid(id);
		ResponseTemplate rt = switchService.searchSwitch(params);
		return ResponseUtil.response(rt);
	}
	@PostMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> addSwitch(
			@RequestBody Switch body
    ) {
		ResponseTemplate rt = switchService.addSwitch(body);

		return ResponseUtil.response(rt);
	}
    @PutMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> updateSwitch(
			@RequestBody Switch body
    ) {
		ResponseTemplate rt = switchService.updateSwitch(body);

        return ResponseUtil.response(rt);
	}
    @DeleteMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> removeSwitch(
			@RequestBody List<Switch> body
    ) {
		ResponseTemplate rt = switchService.removeSwitch(body);

        return ResponseUtil.response(rt);
	}
}