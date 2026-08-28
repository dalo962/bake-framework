package com.soluvis.bake.api.cme.agentlogin;

import com.soluvis.bake.api.cme.agentlogin.vo.AddRangeAgentLogin;
import com.soluvis.bake.api.cme.agentlogin.vo.AgentLogin;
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
@RequestMapping("/api/v1/cme/agent-login")
@RequiredArgsConstructor
public class AgentLoginController {
    private final static Logger logger = LoggerFactory.getLogger(AgentLoginController.class);

	private final AgentLoginService agentLoginService;
	
	@GetMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchAgentLoginList(
			@RequestParam(required = false) String filter,
            AgentLogin params
    ) {
        logger.info("params {}", params);
		ResponseTemplate rt = agentLoginService.searchAgentLoginList(params, filter);
		return ResponseUtil.response(rt);
	}
    @GetMapping(value = "/{id}", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchAgentLogin(
            @PathVariable Long id
    ) {
        AgentLogin params = new AgentLogin();
        params.setDbid(id);
		ResponseTemplate rt = agentLoginService.searchAgentLogin(params);
		return ResponseUtil.response(rt);
	}
	@PostMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> addAgentLogin(
			@RequestBody AgentLogin body
    ) {
		ResponseTemplate rt = agentLoginService.addAgentLogin(body);

		return ResponseUtil.response(rt);
	}
    @PutMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> updateAgentLogin(
			@RequestBody AgentLogin body
    ) {
		ResponseTemplate rt = agentLoginService.updateAgentLogin(body);

        return ResponseUtil.response(rt);
	}
    @DeleteMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> removeAgentLogin(
			@RequestBody List<AgentLogin> body
    ) {
		ResponseTemplate rt = agentLoginService.removeAgentLogin(body);

        return ResponseUtil.response(rt);
	}

    @PostMapping(value = "/range", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> addRangeAgentLogin(
			@RequestBody AddRangeAgentLogin body
    ) {
		ResponseTemplate rt = agentLoginService.addRangeAgentLogin(body);

        return ResponseUtil.response(rt);
	}
}