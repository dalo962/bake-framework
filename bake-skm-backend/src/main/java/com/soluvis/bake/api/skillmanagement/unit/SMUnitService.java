package com.soluvis.bake.api.skillmanagement.unit;

import com.soluvis.bake.api.cme.person.PersonService;
import com.soluvis.bake.api.cme.person.vo.Person;
import com.soluvis.bake.api.cme.person.vo.SkillToPersonRequest;
import com.soluvis.bake.api.cme.skill.Skill;
import com.soluvis.bake.api.skillmanagement.common.vo.SMUser;
import com.soluvis.bake.api.skillmanagement.history.SMHistoryService;
import com.soluvis.bake.api.skillmanagement.history.vo.SMHistory;
import com.soluvis.bake.api.skillmanagement.history.vo.SMHistoryDetail;
import com.soluvis.bake.api.skillmanagement.common.vo.SMUserSearchRequest;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.SessionUtils;
import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.StringUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class SMUnitService {
    private final static Logger logger = LoggerFactory.getLogger(SMUnitService.class);

    private final PersonService personService;
	private final SMUnitMapper smUnitMapper;
    private final SMHistoryService smHistoryService;
	private final SessionUtils sessionUtils;

    public ResponseTemplate searchUserList(SMUserSearchRequest params) {
        ResponseTemplate rt = new ResponseTemplate();

        Map<String,Object> dbParams = new HashMap<>();
        dbParams.put("orgIdList", params.getOrgIdList());

        List<SMUser> list = smUnitMapper.selectUserList(dbParams);

        if(StringUtils.isNotEmpty(params.getFilter())){
            list = userFilter(list, params.getFilter());
        }

        rt.setList(list);

        return rt;
	}
    private List<SMUser> userFilter(List<SMUser> list, String filter) {
	    String keyword = filter.toLowerCase();

	    return list.stream()
	        .filter(item ->
	            (item.getUserCd() != null && item.getUserCd().toLowerCase().contains(keyword)) ||
	            (item.getUserNm() != null && item.getUserNm().toLowerCase().contains(keyword))
	        ).toList();
	}

    @Transactional
	public ResponseTemplate addSkillList(List<Skill> skillList, List<SMUser> userList) {
        ResponseTemplate rt = new ResponseTemplate();

        SMHistory history = new SMHistory();
        history.setOrderedAt(LocalDateTime.now());
        history.setActionType("추가");
        SMHistoryDetail historyDetail = new SMHistoryDetail();
        historyDetail.setSkillList(skillList);

        int excuteCnt = 0;
        for (SMUser user : userList) {
            SkillToPersonRequest req = new SkillToPersonRequest();
            req.setPersonId(user.getPersonId());
            req.setSkillList(skillList);
            excuteCnt += personService.addSkillToPerson(req).getExecuteCnt();

            history.setUserId(user.getId());
            smHistoryService.saveHistory(history, historyDetail);
        }
        rt.setExecuteCnt(excuteCnt);

        return rt;
	}

    @Transactional
    public ResponseTemplate removeSkillList(List<Skill> skillList, List<SMUser> userList) {
        ResponseTemplate rt = new ResponseTemplate();

        SMHistory history = new SMHistory();
        history.setOrderedAt(LocalDateTime.now());
        history.setActionType("삭제");
        SMHistoryDetail historyDetail = new SMHistoryDetail();
        historyDetail.setSkillList(skillList);

        int excuteCnt = 0;
        for (SMUser user : userList) {
            SkillToPersonRequest req = new SkillToPersonRequest();
            req.setPersonId(user.getPersonId());
            req.setSkillList(skillList);
            excuteCnt += personService.removeSkillToPerson(req).getExecuteCnt();

            history.setUserId(user.getId());
            smHistoryService.saveHistory(history, historyDetail);
        }
        rt.setExecuteCnt(excuteCnt);

        return rt;
	}

    public ResponseTemplate searchPersonSkillList(Long dbid){
        ResponseTemplate rt = new ResponseTemplate();
        Person person = new Person();
        person.setDbid(dbid);
        List<Skill> search = smUnitMapper.selectPersonSkillList(person);

        rt.setList(search);
        return rt;
	}
}