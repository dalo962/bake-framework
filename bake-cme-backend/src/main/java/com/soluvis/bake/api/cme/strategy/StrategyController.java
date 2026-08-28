package com.soluvis.bake.api.cme.strategy;

import com.soluvis.bake.api.cme.skill.Skill;
import com.soluvis.bake.api.cme.strategy.vo.DNToStrategyRequest;
import com.soluvis.bake.api.cme.strategy.vo.Strategy;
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
@RequestMapping("/api/v1/cme/strategy")
@RequiredArgsConstructor
public class StrategyController {
    private final static Logger logger = LoggerFactory.getLogger(StrategyController.class);

	private final StrategyService strategyService;
	
	@GetMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchStrategyList(
			@RequestParam(required = false) String filter,
            @RequestParam(required = false) String routingPoint,
            Strategy params
    ) {
		ResponseTemplate rt = strategyService.searchStrategyList(params, filter, routingPoint);

		return ResponseUtil.response(rt);
	}
    @GetMapping(value = "/{id}", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchStrategy(
            @PathVariable Long id
    ) {
        Strategy params = new Strategy();
        params.setDbid(id);
		ResponseTemplate rt = strategyService.searchStrategy(params);

		return ResponseUtil.response(rt);
	}
    @PutMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> updateStrategy(
			@RequestBody Strategy body
    ) {
		ResponseTemplate rt = strategyService.updateStrategy(body);

        return ResponseUtil.response(rt);
	}

    @GetMapping(value = "/dn", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchStrategyDN(
            @RequestParam Long id
    ) {
		ResponseTemplate rt = strategyService.searchStrategyDN(id);
		return ResponseUtil.response(rt);
	}
    @PostMapping(value = "/dn", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> addDNToStrategy(
			@RequestBody DNToStrategyRequest body
    ) {
		ResponseTemplate rt = strategyService.addDNToStrategy(body);

		return ResponseUtil.response(rt);
	}
    @DeleteMapping(value = "/dn", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> removeDNToStrategy(
			@RequestBody DNToStrategyRequest body
    ) {
		ResponseTemplate rt = strategyService.removeDNToStrategy(body);

		return ResponseUtil.response(rt);
	}
}