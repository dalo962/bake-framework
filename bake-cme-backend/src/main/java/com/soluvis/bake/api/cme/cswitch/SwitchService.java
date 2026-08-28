package com.soluvis.bake.api.cme.cswitch;

import com.soluvis.bake.api.cme.common.CommonService;
import com.soluvis.bake.api.cme.common.vo.Obj;
import com.soluvis.bake.api.cme.skill.Skill;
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
public class SwitchService {
    private final static Logger logger = LoggerFactory.getLogger(SwitchService.class);

	private final SwitchMapper switchMapper;
    private final CommonService commonService;
	private final SessionUtils sessionUtils;
	
	public ResponseTemplate searchSwitchList(Switch params, String filter){
        ResponseTemplate rt = new ResponseTemplate();

        List<Switch> search = switchMapper.selectSwitchList(params);

        if(StringUtils.isNotEmpty(filter)){
            rt.setList(filter(search, filter));
        } else {
            rt.setList(search);
        }
        return rt;
	}
    public ResponseTemplate searchSwitch(Switch params){
        ResponseTemplate rt = new ResponseTemplate();
        Switch search = switchMapper.selectSwitchById(params);

        rt.setList(List.of(search));
        return rt;
	}
    private List<Switch> filter(List<Switch> list, String filter) {
	    String keyword = filter.toLowerCase();

	    return list.stream()
	        .filter(item ->
	            (item.getName() != null && item.getName().toLowerCase().contains(keyword)) ||
	            (item.getAlias() != null && item.getAlias().toLowerCase().contains(keyword))
	        ).toList();
	}

    @Transactional
	public ResponseTemplate addSwitch(Switch params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        Switch search = switchMapper.selectSwitchByName(params);

        if(search == null){
            int executeCnt = switchMapper.insertSwitch(params, userCd);
            logger.info("Switch {}", params);
            Obj obj = new Obj();
            obj.setDbid(params.getDbid());
            obj.setTypeName("Switch");
            obj.setName(params.getName());
            commonService.saveObject(obj, userCd);
            rt.setExecuteCnt(executeCnt);
            rt.setList(List.of(params));
        } else {
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("duplicated");
            rt.setResponseMessage("이미 존재하는 Switch입니다.");
            rt.setDetailMsg("name:"+params.getName());
        }
		return rt;
	}

    @Transactional
    public ResponseTemplate updateSwitch(Switch params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        Switch search = switchMapper.selectSwitchByName(params);

        if(search != null && !Objects.equals(search.getDbid(), params.getDbid())){
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("duplicated");
            rt.setResponseMessage("이미 이름이 존재하는 Switch입니다.");
            rt.setDetailMsg("dbid:"+search.getDbid()+" name:"+params.getName());
            return rt;
        }

        int executeCnt = switchMapper.updateSwitch(params, userCd);
        rt.setExecuteCnt(executeCnt);

        if(executeCnt < 1){
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("empty");
            rt.setResponseMessage("해당되는 Switch가 없습니다.");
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
    public ResponseTemplate removeSwitch(List<Switch> params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        for (Switch cSwitch : params) {
            if(commonService.checkDependency(cSwitch.getDbid())){
                rt.setHttpStatus(HttpStatus.BAD_REQUEST);
                rt.setResponseCode("dependency");
                rt.setResponseMessage("해당 자원은 사용되고 있습니다. 사용 해제 후 삭제해 주시기 바랍니다.");
                rt.setDetailMsg(cSwitch.getName());
                return rt;
            }
        }

        int executeCnt = 0;
        for (Switch cSwitch : params) {
            executeCnt += switchMapper.deleteSwitch(cSwitch, userCd);

            Obj obj = new Obj();
            obj.setDbid(cSwitch.getDbid());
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
}