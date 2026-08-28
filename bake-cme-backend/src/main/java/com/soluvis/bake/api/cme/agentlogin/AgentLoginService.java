package com.soluvis.bake.api.cme.agentlogin;

import com.soluvis.bake.api.cme.agentlogin.vo.AddRangeAgentLogin;
import com.soluvis.bake.api.cme.agentlogin.vo.AgentLogin;
import com.soluvis.bake.api.cme.common.CommonService;
import com.soluvis.bake.api.cme.common.vo.Obj;
import com.soluvis.bake.api.cme.cswitch.Switch;
import com.soluvis.bake.api.cme.dn.vo.DN;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.SessionUtils;
import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.StringUtils;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;

@Service
@RequiredArgsConstructor
public class AgentLoginService {

	private final AgentLoginMapper agentLoginMapper;
    private final CommonService commonService;
	private final SessionUtils sessionUtils;
    
    public ResponseTemplate searchAgentLoginList(AgentLogin params, String filter){
        ResponseTemplate rt = new ResponseTemplate();

        List<AgentLogin> search = agentLoginMapper.selectAgentLoginList(params);

        if(StringUtils.isNotEmpty(filter)){
            rt.setList(filter(search, filter));
        } else {
            rt.setList(search);
        }
        return rt;
	}
    public ResponseTemplate searchAgentLogin(AgentLogin params){
        ResponseTemplate rt = new ResponseTemplate();
        AgentLogin search = agentLoginMapper.selectAgentLoginById(params);

        rt.setList(List.of(search));
        return rt;
	}
    private List<AgentLogin> filter(List<AgentLogin> list, String filter) {
	    String keyword = filter.toLowerCase();

	    return list.stream()
	        .filter(item ->
	            (item.getCode() != null && item.getCode().toLowerCase().contains(keyword)) ||
	            (item.getAlias() != null && item.getAlias().toLowerCase().contains(keyword))
	        ).toList();
	}

    @Transactional
	public ResponseTemplate addAgentLogin(AgentLogin params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        AgentLogin search = agentLoginMapper.selectAgentLoginByNumber(params);

        if(search == null){
            int executeCnt = agentLoginMapper.insertAgentLogin(params, userCd);
            Obj obj = new Obj();
            obj.setDbid(params.getDbid());
            obj.setTypeName("Agent Login");
            obj.setName(params.getCode());
            commonService.saveObject(obj, userCd);
            rt.setExecuteCnt(executeCnt);
            rt.setList(List.of(params));
        } else {
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("duplicated");
            rt.setResponseMessage("이미 존재하는 AgentLogin입니다.");
            rt.setDetailMsg("number:"+params.getCode());
        }
		return rt;
	}

    @Transactional
    public ResponseTemplate updateAgentLogin(AgentLogin params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        AgentLogin search = agentLoginMapper.selectAgentLoginByNumber(params);

        if(search != null && !Objects.equals(search.getDbid(), params.getDbid())){
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("duplicated");
            rt.setResponseMessage("이미 이름이 존재하는 AgentLogin입니다.");
            rt.setDetailMsg("dbid:"+search.getDbid()+" number:"+params.getCode());
            return rt;
        }

        int executeCnt = agentLoginMapper.updateAgentLogin(params, userCd);
        rt.setExecuteCnt(executeCnt);

        if(executeCnt < 1){
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("empty");
            rt.setResponseMessage("해당되는 AgentLogin가 없습니다.");
            rt.setDetailMsg("number:"+params.getCode());
            return rt;
        }

        Obj obj = new Obj();
        obj.setDbid(params.getDbid());
        obj.setName(params.getCode());
        commonService.saveObject(obj, userCd);

		return rt;
	}

    @Transactional
    public ResponseTemplate removeAgentLogin(List<AgentLogin> params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        for (AgentLogin agentLogin : params) {
            if(commonService.checkDependency(agentLogin.getDbid())){
                rt.setHttpStatus(HttpStatus.BAD_REQUEST);
                rt.setResponseCode("dependency");
                rt.setResponseMessage("해당 자원은 사용되고 있습니다. 사용 해제 후 삭제해 주시기 바랍니다.");
                rt.setDetailMsg(agentLogin.getCode());
                return rt;
            }
        }

        int executeCnt = 0;
        for (AgentLogin agentLogin : params) {
            executeCnt += agentLoginMapper.deleteAgentLogin(agentLogin, userCd);

            Obj obj = new Obj();
            obj.setDbid(agentLogin.getDbid());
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

    @Transactional
    public ResponseTemplate addRangeAgentLogin(AddRangeAgentLogin req) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        if(!req.validate()) {
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("validate");
            rt.setResponseMessage("입력 정보가 잘못 되었습니다.");
            rt.setDetailMsg(req.toString());
            return rt;
        }

        List<String> codeList = new ArrayList<>();
        String base = req.getStart();
        int iBase = Integer.parseInt(base);
        int baseLen = base.length();
        for (int i = 0; i< req.getCount(); i++) {
            int iCurrent = iBase + (i*req.getIncrement());
            String current = Integer.toString(iCurrent);
            current = StringUtils.leftPad(current, baseLen, '0');
            current = req.getPrefix() + current + req.getSuffix();
            codeList.add(current);
        }

        Map<String, Object> dbParams = new HashMap<>();
        dbParams.put("codeList", codeList);
        dbParams.put("tenantId", req.getTenantId());
        dbParams.put("switchId", req.getSwitchId());
        List<String> duplicatedList = agentLoginMapper.selectAgentLoginDuplicateCheck(dbParams);

        if(!duplicatedList.isEmpty()){
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("duplicated");
            rt.setResponseMessage("이미 존재하는 AgentLogin입니다.");
            rt.setDetailMsg(String.join(", ", duplicatedList));
            return rt;
        }

        int executeCnt = 0;
        for(String code : codeList){
            AgentLogin agentLogin = new AgentLogin();
            agentLogin.setTenantId(req.getTenantId());
            agentLogin.setSwitchId(req.getSwitchId());
            agentLogin.setCode(code);
            agentLogin.setState("Y");

            executeCnt += agentLoginMapper.insertAgentLogin(agentLogin, userCd);
            Obj obj = new Obj();
            obj.setDbid(agentLogin.getDbid());
            obj.setTypeName("Agent Login");
            obj.setName(code);
            commonService.saveObject(obj, userCd);
        }
        rt.setExecuteCnt(executeCnt);

        if(executeCnt != req.getCount()){
            rt.setHttpStatus(HttpStatus.INTERNAL_SERVER_ERROR);
            rt.setResponseCode("some");
            rt.setResponseMessage("일부를 제외하고 저장이 완료되었습니다.");
            rt.setDetailMsg("요청:"+req.getCount()+" 실행:"+executeCnt);
        }
		return rt;
	}

    public ResponseTemplate searchChildAgentLogin(long parentId) {
        ResponseTemplate rt = new ResponseTemplate();
        List<AgentLogin> search = agentLoginMapper.selectChildAgentLogin(parentId);
        rt.setList(search);
        return rt;
    }
}