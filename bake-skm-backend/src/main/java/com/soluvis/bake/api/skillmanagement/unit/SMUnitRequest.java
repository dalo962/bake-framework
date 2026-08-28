package com.soluvis.bake.api.skillmanagement.unit;

import com.soluvis.bake.api.cme.skill.Skill;
import com.soluvis.bake.api.skillmanagement.common.vo.SMUser;
import lombok.Data;

import java.util.List;

@Data
public class SMUnitRequest {
	private List<Skill> skillList;
    private List<SMUser> userList;
}
