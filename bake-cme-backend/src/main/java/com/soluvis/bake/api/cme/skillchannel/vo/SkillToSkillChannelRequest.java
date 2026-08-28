package com.soluvis.bake.api.cme.skillchannel.vo;

import com.soluvis.bake.api.cme.skill.Skill;
import lombok.Data;

import java.util.List;

@Data
public class SkillToSkillChannelRequest {
	private List<Skill> skillList;
    private Long skillChannelId;
}
