package com.soluvis.bake.api.cme.skill;

import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface SkillMapper {
    List<Skill> selectSkillList(Skill skill);

    List<Skill> selectChildSkill(long parentId);
}