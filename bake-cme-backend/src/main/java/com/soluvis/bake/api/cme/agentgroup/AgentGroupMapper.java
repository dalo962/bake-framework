package com.soluvis.bake.api.cme.agentgroup;

import com.soluvis.bake.api.cme.agentgroup.vo.AgentGroup;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface AgentGroupMapper {
	List<AgentGroup> selectAgentGroupList(AgentGroup agentGroup);
    AgentGroup selectAgentGroupById(AgentGroup agentGroup);
    AgentGroup selectAgentGroupByName(AgentGroup agentGroup);

	int insertAgentGroup(AgentGroup agentGroup, String userCd);
	int updateAgentGroup(AgentGroup agentGroup, String userCd);
	int deleteAgentGroup(AgentGroup agentGroup, String userCd);
}