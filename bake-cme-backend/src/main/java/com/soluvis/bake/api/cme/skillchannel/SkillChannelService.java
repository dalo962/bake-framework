package com.soluvis.bake.api.cme.skillchannel;

import com.soluvis.bake.api.cme.common.CommonService;
import com.soluvis.bake.api.cme.common.vo.Obj;
import com.soluvis.bake.api.cme.common.vo.ObjectToObject;
import com.soluvis.bake.api.cme.skill.Skill;
import com.soluvis.bake.api.cme.skill.SkillService;
import com.soluvis.bake.api.cme.skillchannel.vo.SkillChannel;
import com.soluvis.bake.api.cme.skillchannel.vo.SkillToSkillChannelRequest;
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
public class SkillChannelService {
    private final static Logger logger = LoggerFactory.getLogger(SkillChannelService.class);

	private final SkillChannelMapper skillChannelMapper;
    private final SkillService skillService;
    private final CommonService commonService;
	private final SessionUtils sessionUtils;
	
	public ResponseTemplate searchSkillChannelList(SkillChannel params, String filter){
        ResponseTemplate rt = new ResponseTemplate();

        List<SkillChannel> search = skillChannelMapper.selectSkillChannelList(params);

        if(StringUtils.isNotEmpty(filter)){
            rt.setList(filter(search, filter));
        } else {
            rt.setList(search);
        }
        return rt;
	}
    private List<SkillChannel> filter(List<SkillChannel> list, String filter) {
	    String keyword = filter.toLowerCase();

	    return list.stream()
	        .filter(item ->
	            (item.getName() != null && item.getName().toLowerCase().contains(keyword)) ||
	            (item.getAlias() != null && item.getAlias().toLowerCase().contains(keyword))
	        ).toList();
	}
    public ResponseTemplate searchSkillChannel(SkillChannel params){
        ResponseTemplate rt = new ResponseTemplate();
        SkillChannel search = skillChannelMapper.selectSkillChannelById(params);

        rt.setList(List.of(search));
        return rt;
	}

    @Transactional
	public ResponseTemplate addSkillChannel(SkillChannel params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        SkillChannel search = skillChannelMapper.selectSkillChannelByName(params);

        if(search == null){
            int executeCnt = skillChannelMapper.insertSkillChannel(params, userCd);
            logger.info("SkillChannel {}", params);
            Obj obj = new Obj();
            obj.setDbid(params.getDbid());
            obj.setTypeName("Skill Channel");
            obj.setName(params.getName());
            commonService.saveObject(obj, userCd);
            rt.setExecuteCnt(executeCnt);
            rt.setList(List.of(params));
        } else {
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("duplicated");
            rt.setResponseMessage("이미 존재하는 SkillChannel입니다.");
            rt.setDetailMsg("name:"+params.getName());
        }
		return rt;
	}

    @Transactional
    public ResponseTemplate updateSkillChannel(SkillChannel params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        SkillChannel search = skillChannelMapper.selectSkillChannelByName(params);

        if(search != null && !Objects.equals(search.getDbid(), params.getDbid())){
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("duplicated");
            rt.setResponseMessage("이미 이름이 존재하는 SkillChannel입니다.");
            rt.setDetailMsg("dbid:"+search.getDbid()+" name:"+params.getName());
            return rt;
        }

        int executeCnt = skillChannelMapper.updateSkillChannel(params, userCd);
        rt.setExecuteCnt(executeCnt);

        if(executeCnt < 1){
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("empty");
            rt.setResponseMessage("해당되는 SkillChannel이 없습니다.");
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
    public ResponseTemplate removeSkillChannel(List<SkillChannel> params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        for (SkillChannel skillChannel : params) {
            if(commonService.checkDependency(skillChannel.getDbid())){
                rt.setHttpStatus(HttpStatus.BAD_REQUEST);
                rt.setResponseCode("dependency");
                rt.setResponseMessage("해당 자원은 사용되고 있습니다. 사용 해제 후 삭제해 주시기 바랍니다.");
                rt.setDetailMsg(skillChannel.getName());
                return rt;
            }
        }

        int executeCnt = 0;
        for (SkillChannel skillChannel : params) {
            executeCnt += skillChannelMapper.deleteSkillChannel(skillChannel, userCd);

            Obj obj = new Obj();
            obj.setDbid(skillChannel.getDbid());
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

    public ResponseTemplate searchSkillChannelSkill(long dbid){
        ResponseTemplate rt = new ResponseTemplate();
        List<Skill> search = skillChannelMapper.selectChildSkill(dbid);
        rt.setList(search);
        return rt;
	}

    @Transactional
    public ResponseTemplate addSkillToSkillChannel(SkillToSkillChannelRequest params) {
        String userCd = sessionUtils.getUserCd();
        ResponseTemplate rt = new ResponseTemplate();

        List<Skill> skillList = params.getSkillList();
        long skillChannelId = params.getSkillChannelId();

        int executeCnt = 0;
        for (Skill skill : skillList) {
            ObjectToObject oto = new ObjectToObject();
            oto.setParentId(skillChannelId);
            oto.setChildId(skill.getDbid());
            executeCnt += commonService.saveObjectToObject(oto, userCd).getExecuteCnt();
        }
        rt.setExecuteCnt(executeCnt);

        return rt;
    }

    @Transactional
    public ResponseTemplate removeSkillToSkillChannel(SkillToSkillChannelRequest params) {
        String userCd = sessionUtils.getUserCd();
        ResponseTemplate rt = new ResponseTemplate();

        List<Skill> skillList = params.getSkillList();
        long skillChannelId = params.getSkillChannelId();

        int executeCnt = 0;
        for (Skill skill : skillList) {
            ObjectToObject oto = new ObjectToObject();
            oto.setParentId(skillChannelId);
            oto.setChildId(skill.getDbid());
            executeCnt += commonService.removeObjectToObject(oto, userCd).getExecuteCnt();
        }
        rt.setExecuteCnt(executeCnt);

        return rt;
    }
}