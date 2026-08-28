package com.soluvis.bake.api.cme.person;

import com.soluvis.bake.api.cme.common.vo.Dependency;
import com.soluvis.bake.api.cme.person.vo.Person;
import com.soluvis.bake.api.cme.skill.Skill;
import com.soluvis.bake.api.system.user.User;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface PersonMapper {
	List<Person> selectPersonList(Person person);
    Person selectPersonById(Person person);
    Person selectPersonByName(Person person);

	int insertPerson(Person person, String userCd);
	int updatePerson(Person person, String userCd);
	int deletePerson(Person person, String userCd);

    int insertSkillToPerson(Person person, Skill skill, String userCd);
    int deleteSkillToPerson(Person person, Skill skill, String userCd);

    List<User> selectUserByPerson(Long dbid);
    List<Dependency> selectDependencyUser(Long id);
    int insertUserToPerson(Person person, User user, String userCd);
    int deleteUserToPerson(Person person, User user, String userCd);

    List<Person> selectChildPerson(long parentId);
}