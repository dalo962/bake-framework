package com.soluvis.bake.api.cme.person;

import com.soluvis.bake.api.cme.agentlogin.AgentLoginService;
import com.soluvis.bake.api.cme.agentlogin.vo.AgentLogin;
import com.soluvis.bake.api.cme.common.CommonService;
import com.soluvis.bake.api.cme.common.vo.Dependency;
import com.soluvis.bake.api.cme.common.vo.Obj;
import com.soluvis.bake.api.cme.common.vo.ObjectToObject;
import com.soluvis.bake.api.cme.person.vo.AgentLoginToPersonRequest;
import com.soluvis.bake.api.cme.person.vo.Person;
import com.soluvis.bake.api.cme.person.vo.SkillToPersonRequest;
import com.soluvis.bake.api.cme.person.vo.UserToPersonRequest;
import com.soluvis.bake.api.cme.skill.Skill;
import com.soluvis.bake.api.cme.skill.SkillService;
import com.soluvis.bake.api.system.user.User;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.SessionUtils;
import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.StringUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Objects;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PersonService {
    private final static Logger logger = LoggerFactory.getLogger(PersonService.class);

	private final PersonMapper personMapper;
    private final AgentLoginService agentLoginService;
    private final SkillService skillService;
    private final CommonService commonService;
	private final SessionUtils sessionUtils;
	
	public ResponseTemplate searchPersonList(Person params, String filter){
        ResponseTemplate rt = new ResponseTemplate();

        List<Person> search = personMapper.selectPersonList(params);

        if(StringUtils.isNotEmpty(filter)){
            rt.setList(filter(search, filter));
        } else {
            rt.setList(search);
        }
        return rt;
	}
    private List<Person> filter(List<Person> list, String filter) {
	    String keyword = filter.toLowerCase();

	    return list.stream()
	        .filter(item ->
	            (item.getName() != null && item.getName().toLowerCase().contains(keyword)) ||
                (item.getFirst() != null && item.getFirst().toLowerCase().contains(keyword)) ||
                (item.getLast() != null && item.getLast().toLowerCase().contains(keyword)) ||
                (item.getEmployeeId() != null && item.getEmployeeId().toLowerCase().contains(keyword)) ||
	            (item.getAlias() != null && item.getAlias().toLowerCase().contains(keyword))
	        ).toList();
	}
    public ResponseTemplate searchPerson(Person params){
        ResponseTemplate rt = new ResponseTemplate();
        Person search = personMapper.selectPersonById(params);

        rt.setList(List.of(search));
        return rt;
	}

    @Transactional
	public ResponseTemplate addPerson(Person params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        Person search = personMapper.selectPersonByName(params);

        if(search == null){
            int executeCnt = personMapper.insertPerson(params, userCd);
            logger.info("Person {}", params);
            Obj obj = new Obj();
            obj.setDbid(params.getDbid());
            obj.setTypeName("Person");
            obj.setName(params.getName());
            commonService.saveObject(obj, userCd);
            rt.setExecuteCnt(executeCnt);
            rt.setList(List.of(params));
        } else {
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("duplicated");
            rt.setResponseMessage("이미 존재하는 Person입니다.");
            rt.setDetailMsg("name:"+params.getName());
        }
		return rt;
	}

    @Transactional
    public ResponseTemplate updatePerson(Person params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        Person search = personMapper.selectPersonByName(params);

        if(search != null && !Objects.equals(search.getDbid(), params.getDbid())){
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("duplicated");
            rt.setResponseMessage("이미 이름이 존재하는 Person입니다.");
            rt.setDetailMsg("dbid:"+search.getDbid()+" name:"+params.getName());
            return rt;
        }

        int executeCnt = personMapper.updatePerson(params, userCd);
        rt.setExecuteCnt(executeCnt);

        if(executeCnt < 1){
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("empty");
            rt.setResponseMessage("해당되는 Person가 없습니다.");
            rt.setDetailMsg("name:"+params.getName());
            return rt;
        }

        Obj obj = new Obj();
        obj.setDbid(params.getDbid());
        obj.setName(params.getName());
        commonService.saveObject(obj, userCd);

		return rt;
	}

    @Transactional
    public ResponseTemplate removePerson(List<Person> params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        for (Person person : params) {
            if(commonService.checkDependency(person.getDbid())){
                rt.setHttpStatus(HttpStatus.BAD_REQUEST);
                rt.setResponseCode("dependency");
                rt.setResponseMessage("해당 자원은 사용되고 있습니다. 사용 해제 후 삭제해 주시기 바랍니다.");
                rt.setDetailMsg(person.getName());
                return rt;
            }
        }

        int executeCnt = 0;
        for (Person person : params) {
            executeCnt += personMapper.deletePerson(person, userCd);

            Obj obj = new Obj();
            obj.setDbid(person.getDbid());
            commonService.removeObject(obj, userCd);
        }
        rt.setExecuteCnt(executeCnt);

        if(params.size() != executeCnt) {
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("some");
            rt.setResponseMessage("일부를 제외하고 삭제가 완료되었습니다.");
            rt.setDetailMsg("요청:"+params.size()+" 실행:"+executeCnt);
        }

		return rt;
	}

    public ResponseTemplate searchPersonAgentLogin(long dbid){
        ResponseTemplate rt = new ResponseTemplate();
        List<AgentLogin> search = agentLoginService.searchChildAgentLogin(dbid).getList().stream()
                .map(AgentLogin.class::cast)
                .toList();
        rt.setList(search);
        return rt;
	}

    @Transactional
    public ResponseTemplate addAgentLoginToPerson(AgentLoginToPersonRequest params) {
        String userCd = sessionUtils.getUserCd();
        ResponseTemplate rt = new ResponseTemplate();

        List<AgentLogin> agentLoginList = params.getAgentLoginList();
        long personId = params.getPersonId();

        int executeCnt = 0;
        for (AgentLogin agentLogin : agentLoginList) {
            ObjectToObject oto = new ObjectToObject();
            oto.setParentId(personId);
            oto.setChildId(agentLogin.getDbid());
            executeCnt += commonService.saveObjectToObject(oto, userCd).getExecuteCnt();
        }
        rt.setExecuteCnt(executeCnt);

        return rt;
    }

    @Transactional
    public ResponseTemplate removeAgentLoginToPerson(AgentLoginToPersonRequest params) {
        String userCd = sessionUtils.getUserCd();
        ResponseTemplate rt = new ResponseTemplate();

        List<AgentLogin> agentLoginList = params.getAgentLoginList();
        long personId = params.getPersonId();

        int executeCnt = 0;
        for (AgentLogin agentLogin : agentLoginList) {
            ObjectToObject oto = new ObjectToObject();
            oto.setParentId(personId);
            oto.setChildId(agentLogin.getDbid());
            executeCnt += commonService.removeObjectToObject(oto, userCd).getExecuteCnt();
        }
        rt.setExecuteCnt(executeCnt);

        return rt;
    }

    public ResponseTemplate searchPersonSkill(long dbid){
        ResponseTemplate rt = new ResponseTemplate();
        List<Skill> search = skillService.searchChildSkill(dbid).getList().stream()
                .map(Skill.class::cast)
                .toList();
        rt.setList(search);
        return rt;
	}

    @Transactional
    public ResponseTemplate addSkillToPerson(SkillToPersonRequest params) {
        String userCd = sessionUtils.getUserCd();
        ResponseTemplate rt = new ResponseTemplate();

        List<Skill> skillList = params.getSkillList();
        long personId = params.getPersonId();

        Set<Long> ownSkillSet = searchPersonSkill(personId).getList().stream()
                .map(n -> ((Skill) n).getDbid())
                .collect(Collectors.toSet());

        Person person = new Person();
        person.setDbid(personId);

        int executeCnt = 0;
        for (Skill skill : skillList) {
            long skillDbid = skill.getDbid();

            if(ownSkillSet.contains(skillDbid)){
                personMapper.deleteSkillToPerson(person, skill, userCd);
                executeCnt += personMapper.insertSkillToPerson(person, skill, userCd);
            } else {
                executeCnt += personMapper.insertSkillToPerson(person, skill, userCd);
                ObjectToObject oto = new ObjectToObject();
                oto.setParentId(personId);
                oto.setChildId(skill.getDbid());
                commonService.saveObjectToObject(oto, userCd);
            }

        }
        rt.setExecuteCnt(executeCnt);

        return rt;
    }

    @Transactional
    public ResponseTemplate removeSkillToPerson(SkillToPersonRequest params) {
        String userCd = sessionUtils.getUserCd();
        ResponseTemplate rt = new ResponseTemplate();

        List<Skill> skillList = params.getSkillList();
        long personId = params.getPersonId();

        Person person = new Person();
        person.setDbid(personId);

        int executeCnt = 0;
        for (Skill skill : skillList) {
            executeCnt += personMapper.deleteSkillToPerson(person, skill, userCd);

            ObjectToObject oto = new ObjectToObject();
            oto.setParentId(personId);
            oto.setChildId(skill.getDbid());
            commonService.removeObjectToObject(oto, userCd);
        }
        rt.setExecuteCnt(executeCnt);

        return rt;
    }

    public ResponseTemplate searchPersonUser(long dbid){
        ResponseTemplate rt = new ResponseTemplate();
        List<User> search = personMapper.selectUserByPerson(dbid);
        rt.setList(search);
        return rt;
	}
    public ResponseTemplate searchDependencyUser(long id){
        ResponseTemplate rt = new ResponseTemplate();
        List<Dependency> search = personMapper.selectDependencyUser(id);
        rt.setList(search);
        return rt;
	}

    @Transactional
    public ResponseTemplate addUserToPerson(UserToPersonRequest params) {
        String userCd = sessionUtils.getUserCd();
        ResponseTemplate rt = new ResponseTemplate();

        List<User> userList = params.getUserList();
        for (User user : userList) {
            List<Dependency> dep = personMapper.selectDependencyUser(user.getId());
            if(!dep.isEmpty()){
                rt.setHttpStatus(HttpStatus.BAD_REQUEST);
                rt.setResponseCode("duplicated");
                rt.setResponseMessage("이미 다른 Person에 매핑된 상담사입니다. 매핑 해제후 다시 시도해 주시기 바랍니다.");
                rt.setDetailMsg("name:"+dep.getFirst().getName());
                return rt;
            }
        }

        long personId = params.getPersonId();

        Person person = new Person();
        person.setDbid(personId);

        personMapper.deleteUserToPerson(person, null, userCd);
        int executeCnt = 0;
        for (User user : userList) {
            executeCnt += personMapper.insertUserToPerson(person, user, userCd);
        }
        rt.setExecuteCnt(executeCnt);

        return rt;
    }

    @Transactional
    public ResponseTemplate removeUserToPerson(UserToPersonRequest params) {
        String userCd = sessionUtils.getUserCd();
        ResponseTemplate rt = new ResponseTemplate();

        List<User> userList = params.getUserList();
        long personId = params.getPersonId();

        Person person = new Person();
        person.setDbid(personId);

        int executeCnt = 0;
        for (User user : userList) {
            executeCnt += personMapper.deleteUserToPerson(person, user, userCd);
        }
        rt.setExecuteCnt(executeCnt);

        return rt;
    }

    public ResponseTemplate searchChildPerson(long parentId) {
        ResponseTemplate rt = new ResponseTemplate();
        List<Person> search = personMapper.selectChildPerson(parentId);
        rt.setList(search);
        return rt;
    }
}