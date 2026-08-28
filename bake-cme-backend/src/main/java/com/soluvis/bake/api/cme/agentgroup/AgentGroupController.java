package com.soluvis.bake.api.cme.agentgroup;

import com.soluvis.bake.api.cme.agentgroup.vo.AgentGroup;
import com.soluvis.bake.api.cme.agentgroup.vo.PersonToAgentGroupRequest;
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
@RequestMapping("/api/v1/cme/agent-group")
@RequiredArgsConstructor
public class AgentGroupController {
    private final static Logger logger = LoggerFactory.getLogger(AgentGroupController.class);

	private final AgentGroupService agentGroupService;
	
	@GetMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchAgentGroupList(
			@RequestParam(required = false) String filter,
            AgentGroup params
    ) {
		ResponseTemplate rt = agentGroupService.searchAgentGroupList(params, filter);

		return ResponseUtil.response(rt);
	}
    @GetMapping(value = "/{id}", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchAgentGroup(
            @PathVariable Long id
    ) {
        AgentGroup params = new AgentGroup();
        params.setDbid(id);
		ResponseTemplate rt = agentGroupService.searchAgentGroup(params);
		return ResponseUtil.response(rt);
	}

	@PostMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> addAgentGroup(
			@RequestBody AgentGroup body
    ) {
		ResponseTemplate rt = agentGroupService.addAgentGroup(body);

		return ResponseUtil.response(rt);
	}
    @PutMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> updateAgentGroup(
			@RequestBody AgentGroup body
    ) {
		ResponseTemplate rt = agentGroupService.updateAgentGroup(body);

        return ResponseUtil.response(rt);
	}
    @DeleteMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> removeAgentGroup(
			@RequestBody List<AgentGroup> body
    ) {
		ResponseTemplate rt = agentGroupService.removeAgentGroup(body);

        return ResponseUtil.response(rt);
	}

    @GetMapping(value = "/person", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchAgentGroupPerson(
            @RequestParam Long id
    ) {
		ResponseTemplate rt = agentGroupService.searchAgentGroupPerson(id);
		return ResponseUtil.response(rt);
	}
    @PostMapping(value = "/person", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> addPersonToAgentGroup(
			@RequestBody PersonToAgentGroupRequest body
    ) {
		ResponseTemplate rt = agentGroupService.addPersonToAgentGroup(body);

		return ResponseUtil.response(rt);
	}
    @DeleteMapping(value = "/person", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> removePersonToAgentGroup(
			@RequestBody PersonToAgentGroupRequest body
    ) {
		ResponseTemplate rt = agentGroupService.removePersonToAgentGroup(body);

		return ResponseUtil.response(rt);
	}
}