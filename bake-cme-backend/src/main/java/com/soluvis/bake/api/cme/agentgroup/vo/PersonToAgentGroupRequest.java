package com.soluvis.bake.api.cme.agentgroup.vo;

import com.soluvis.bake.api.cme.dn.vo.DN;
import com.soluvis.bake.api.cme.person.vo.Person;
import lombok.Data;

import java.util.List;

@Data
public class PersonToAgentGroupRequest {
	private List<Person> personList;
    private Long agentGroupId;
}
