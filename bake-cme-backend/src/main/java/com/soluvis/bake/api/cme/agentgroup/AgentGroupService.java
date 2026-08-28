package com.soluvis.bake.api.cme.agentgroup;

import com.soluvis.bake.api.cme.agentgroup.vo.AgentGroup;
import com.soluvis.bake.api.cme.agentgroup.vo.PersonToAgentGroupRequest;
import com.soluvis.bake.api.cme.common.CommonService;
import com.soluvis.bake.api.cme.common.vo.Obj;
import com.soluvis.bake.api.cme.common.vo.ObjectToObject;
import com.soluvis.bake.api.cme.person.PersonService;
import com.soluvis.bake.api.cme.person.vo.Person;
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

@Service
@RequiredArgsConstructor
public class AgentGroupService {
    private final static Logger logger = LoggerFactory.getLogger(AgentGroupService.class);

	private final AgentGroupMapper agentGroupMapper;
    private final PersonService personService;
    private final CommonService commonService;
	private final SessionUtils sessionUtils;
	
	public ResponseTemplate searchAgentGroupList(AgentGroup params, String filter){
        ResponseTemplate rt = new ResponseTemplate();

        List<AgentGroup> search = agentGroupMapper.selectAgentGroupList(params);

        if(StringUtils.isNotEmpty(filter)){
            rt.setList(filter(search, filter));
        } else {
            rt.setList(search);
        }
        return rt;
	}
    private List<AgentGroup> filter(List<AgentGroup> list, String filter) {
	    String keyword = filter.toLowerCase();

	    return list.stream()
	        .filter(item ->
	            (item.getName() != null && item.getName().toLowerCase().contains(keyword)) ||
	            (item.getAlias() != null && item.getAlias().toLowerCase().contains(keyword))
	        ).toList();
	}
    public ResponseTemplate searchAgentGroup(AgentGroup params){
        ResponseTemplate rt = new ResponseTemplate();
        AgentGroup search = agentGroupMapper.selectAgentGroupById(params);

        rt.setList(List.of(search));
        return rt;
	}

    @Transactional
	public ResponseTemplate addAgentGroup(AgentGroup params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        AgentGroup search = agentGroupMapper.selectAgentGroupByName(params);

        if(search == null){
            int executeCnt = agentGroupMapper.insertAgentGroup(params, userCd);
            logger.info("AgentGroup {}", params);
            Obj obj = new Obj();
            obj.setDbid(params.getDbid());
            obj.setTypeName("Agent Group");
            obj.setName(params.getName());
            commonService.saveObject(obj, userCd);
            rt.setExecuteCnt(executeCnt);
            rt.setList(List.of(params));
        } else {
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("duplicated");
            rt.setResponseMessage("이미 존재하는 AgentGroup입니다.");
            rt.setDetailMsg("name:"+params.getName());
        }
		return rt;
	}

    @Transactional
    public ResponseTemplate updateAgentGroup(AgentGroup params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        AgentGroup search = agentGroupMapper.selectAgentGroupByName(params);

        if(search != null && !Objects.equals(search.getDbid(), params.getDbid())){
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("duplicated");
            rt.setResponseMessage("이미 이름이 존재하는 AgentGroup입니다.");
            rt.setDetailMsg("dbid:"+search.getDbid()+" name:"+params.getName());
            return rt;
        }

        int executeCnt = agentGroupMapper.updateAgentGroup(params, userCd);
        rt.setExecuteCnt(executeCnt);

        if(executeCnt < 1){
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("empty");
            rt.setResponseMessage("해당되는 AgentGroup가 없습니다.");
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
    public ResponseTemplate removeAgentGroup(List<AgentGroup> params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        for (AgentGroup agentGroup : params) {
            if(commonService.checkDependency(agentGroup.getDbid())){
                rt.setHttpStatus(HttpStatus.BAD_REQUEST);
                rt.setResponseCode("dependency");
                rt.setResponseMessage("해당 자원은 사용되고 있습니다. 사용 해제 후 삭제해 주시기 바랍니다.");
                rt.setDetailMsg(agentGroup.getName());
                return rt;
            }
        }

        int executeCnt = 0;
        for (AgentGroup agentGroup : params) {
            executeCnt += agentGroupMapper.deleteAgentGroup(agentGroup, userCd);

            Obj obj = new Obj();
            obj.setDbid(agentGroup.getDbid());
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

    public ResponseTemplate searchAgentGroupPerson(long dbid){
        ResponseTemplate rt = new ResponseTemplate();
        List<Person> search = personService.searchChildPerson(dbid).getList().stream()
                .map(Person.class::cast)
                .toList();
        rt.setList(search);
        return rt;
	}

    @Transactional
    public ResponseTemplate addPersonToAgentGroup(PersonToAgentGroupRequest params) {
        String userCd = sessionUtils.getUserCd();
        ResponseTemplate rt = new ResponseTemplate();

        List<Person> personList = params.getPersonList();
        long agentGroupId = params.getAgentGroupId();

        int executeCnt = 0;
        for (Person person : personList) {
            ObjectToObject oto = new ObjectToObject();
            oto.setParentId(agentGroupId);
            oto.setChildId(person.getDbid());
            executeCnt += commonService.saveObjectToObject(oto, userCd).getExecuteCnt();
        }
        rt.setExecuteCnt(executeCnt);

        return rt;
    }

    @Transactional
    public ResponseTemplate removePersonToAgentGroup(PersonToAgentGroupRequest params) {
        String userCd = sessionUtils.getUserCd();
        ResponseTemplate rt = new ResponseTemplate();

        List<Person> personList = params.getPersonList();
        long agentGroupId = params.getAgentGroupId();

        int executeCnt = 0;
        for (Person person : personList) {
            ObjectToObject oto = new ObjectToObject();
            oto.setParentId(agentGroupId);
            oto.setChildId(person.getDbid());
            executeCnt += commonService.removeObjectToObject(oto, userCd).getExecuteCnt();
        }
        rt.setExecuteCnt(executeCnt);

        return rt;
    }
}