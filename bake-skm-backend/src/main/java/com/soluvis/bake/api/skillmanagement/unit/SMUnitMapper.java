package com.soluvis.bake.api.skillmanagement.unit;

import com.soluvis.bake.api.cme.person.vo.Person;
import com.soluvis.bake.api.cme.skill.Skill;
import com.soluvis.bake.api.skillmanagement.common.vo.SMUser;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Map;

@Mapper
public interface SMUnitMapper {
    List<SMUser> selectUserList(Map<String, Object> params);
    List<Skill> selectPersonSkillList(Person person);
}