package com.soluvis.bake.api.cme.skill;

import com.soluvis.bake.api.cme.common.CommonService;
import com.soluvis.bake.api.cme.common.vo.Obj;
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
public class SkillService {
    private final static Logger logger = LoggerFactory.getLogger(SkillService.class);

	private final SkillMapper skillMapper;
    private final CommonService commonService;
	private final SessionUtils sessionUtils;
	
	public ResponseTemplate searchSkillList(Skill params, String filter){
        ResponseTemplate rt = new ResponseTemplate();

        List<Skill> search = skillMapper.selectSkillList(params);

        if(StringUtils.isNotEmpty(filter)){
            rt.setList(filter(search, filter));
        } else {
            rt.setList(search);
        }
        return rt;
	}
    public ResponseTemplate searchSkill(Skill params){
        ResponseTemplate rt = new ResponseTemplate();
        Skill search = skillMapper.selectSkillById(params);

        rt.setList(List.of(search));
        return rt;
	}
    private List<Skill> filter(List<Skill> list, String filter) {
	    String keyword = filter.toLowerCase();

	    return list.stream()
	        .filter(item ->
	            (item.getName() != null && item.getName().toLowerCase().contains(keyword)) ||
	            (item.getAlias() != null && item.getAlias().toLowerCase().contains(keyword))
	        ).toList();
	}

    @Transactional
	public ResponseTemplate addSkill(Skill params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        Skill search = skillMapper.selectSkillByName(params);

        if(search == null){
            int executeCnt = skillMapper.insertSkill(params, userCd);
            logger.info("Skill {}", params);
            Obj obj = new Obj();
            obj.setDbid(params.getDbid());
            obj.setTypeName("Skill");
            obj.setName(params.getName());
            commonService.saveObject(obj, userCd);
            rt.setExecuteCnt(executeCnt);
            rt.setList(List.of(params));
        } else {
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("duplicated");
            rt.setResponseMessage("이미 존재하는 Skill입니다.");
            rt.setDetailMsg("name:"+params.getName());
        }
		return rt;
	}

    @Transactional
    public ResponseTemplate updateSkill(Skill params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        Skill search = skillMapper.selectSkillByName(params);

        if(search != null && !Objects.equals(search.getDbid(), params.getDbid())){
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("duplicated");
            rt.setResponseMessage("이미 이름이 존재하는 Skill입니다.");
            rt.setDetailMsg("dbid:"+search.getDbid()+" name:"+params.getName());
            return rt;
        }

        int executeCnt = skillMapper.updateSkill(params, userCd);
        rt.setExecuteCnt(executeCnt);

        if(executeCnt < 1){
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("empty");
            rt.setResponseMessage("해당되는 Skill가 없습니다.");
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
    public ResponseTemplate removeSkill(List<Skill> params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        for (Skill skill : params) {
            if(commonService.checkDependency(skill.getDbid())){
                rt.setHttpStatus(HttpStatus.BAD_REQUEST);
                rt.setResponseCode("dependency");
                rt.setResponseMessage("해당 자원은 사용되고 있습니다. 사용 해제 후 삭제해 주시기 바랍니다.");
                rt.setDetailMsg(skill.getName());
                return rt;
            }
        }

        int executeCnt = 0;
        for (Skill skill : params) {
            executeCnt += skillMapper.deleteSkill(skill, userCd);

            Obj obj = new Obj();
            obj.setDbid(skill.getDbid());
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

    public ResponseTemplate searchChildSkill(long parentId) {
        ResponseTemplate rt = new ResponseTemplate();
        List<Skill> search = skillMapper.selectChildSkill(parentId);
        rt.setList(search);
        return rt;
    }
}