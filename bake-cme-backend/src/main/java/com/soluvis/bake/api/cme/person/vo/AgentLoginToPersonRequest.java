package com.soluvis.bake.api.cme.person.vo;

import com.soluvis.bake.api.cme.agentlogin.vo.AgentLogin;
import com.soluvis.bake.api.cme.dn.vo.DN;
import lombok.Data;

import java.util.List;

@Data
public class AgentLoginToPersonRequest {
	private List<AgentLogin> agentLoginList;
    private Long personId;
}
