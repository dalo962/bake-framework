package com.soluvis.bake.api.cme.skill;

import com.soluvis.bake.api.cme.agentlogin.vo.AgentLogin;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface SkillMapper {
	List<Skill> selectSkillList(Skill skill);
    Skill selectSkillById(Skill skill);
    Skill selectSkillByName(Skill skill);
	int insertSkill(Skill skill, String userCd);
	int updateSkill(Skill skill, String userCd);
	int deleteSkill(Skill skill, String userCd);

    List<Skill> selectChildSkill(long parentId);
}