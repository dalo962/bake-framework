package com.soluvis.bake.api.cme.person.vo;

import com.soluvis.bake.api.cme.dn.vo.DN;
import com.soluvis.bake.api.cme.skill.Skill;
import lombok.Data;

import java.util.List;

@Data
public class SkillToPersonRequest {
	private List<Skill> skillList;
    private Long personId;
}
