package com.soluvis.bake.api.cme.agentlogin;

import com.soluvis.bake.api.cme.agentlogin.vo.AgentLogin;
import com.soluvis.bake.api.cme.dn.vo.DN;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Map;

@Mapper
public interface AgentLoginMapper {
	List<AgentLogin> selectAgentLoginList(AgentLogin agentLogin);
    AgentLogin selectAgentLoginById(AgentLogin agentLogin);
    AgentLogin selectAgentLoginByNumber(AgentLogin agentLogin);
	int insertAgentLogin(AgentLogin agentLogin, String userCd);
	int updateAgentLogin(AgentLogin agentLogin, String userCd);
	int deleteAgentLogin(AgentLogin agentLogin, String userCd);

    List<String> selectAgentLoginDuplicateCheck(Map<String,Object> params);

    List<AgentLogin> selectChildAgentLogin(long parentId);
}