package com.soluvis.bake.api.cme.person;

import com.soluvis.bake.api.cme.person.vo.Person;
import com.soluvis.bake.api.cme.skill.Skill;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface PersonMapper {
    List<Person> selectPersonList(Person person);
    int insertSkillToPerson(Person person, Skill skill, String userCd);
    int deleteSkillToPerson(Person person, Skill skill, String userCd);
    int deleteSkillToPersonAll(Person person, String userCd);
}