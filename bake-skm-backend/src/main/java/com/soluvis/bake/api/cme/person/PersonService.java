package com.soluvis.bake.api.cme.person;

import com.soluvis.bake.api.cme.common.CommonService;
import com.soluvis.bake.api.cme.common.vo.ObjectToObject;
import com.soluvis.bake.api.cme.person.vo.Person;
import com.soluvis.bake.api.cme.person.vo.SkillToPersonRequest;
import com.soluvis.bake.api.cme.skill.Skill;
import com.soluvis.bake.api.cme.skill.SkillService;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.SessionUtils;
import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.StringUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PersonService {
    private final static Logger logger = LoggerFactory.getLogger(PersonService.class);

	private final PersonMapper personMapper;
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

        Set<Skill> ownSkillSet = searchPersonSkill(personId).getList().stream()
                .map(n -> ((Skill) n))
                .collect(Collectors.toSet());

        Set<Long> ownSkillIdSet = searchPersonSkill(personId).getList().stream()
                .map(n -> ((Skill) n).getDbid())
                .collect(Collectors.toSet());

        Person person = new Person();
        person.setDbid(personId);

        int executeCnt = 0;
        for (Skill skill : skillList) {
            if (!ownSkillSet.contains(skill)) {
                long skillDbid = skill.getDbid();
                if (ownSkillIdSet.contains(skillDbid)) {
                    personMapper.deleteSkillToPerson(person, skill, userCd);
                }
                executeCnt += personMapper.insertSkillToPerson(person, skill, userCd);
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
        }
        rt.setExecuteCnt(executeCnt);

        return rt;
    }

    @Transactional
    public ResponseTemplate removeSkillToPersonAll(SkillToPersonRequest params) {
        String userCd = sessionUtils.getUserCd();
        ResponseTemplate rt = new ResponseTemplate();

        Person person = new Person();
        person.setDbid(params.getPersonId());

        int executeCnt = personMapper.deleteSkillToPersonAll(person, userCd);
        rt.setExecuteCnt(executeCnt);

        return rt;
    }
}