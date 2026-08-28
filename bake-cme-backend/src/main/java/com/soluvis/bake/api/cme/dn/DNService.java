package com.soluvis.bake.api.cme.dn;

import com.soluvis.bake.api.cme.common.CommonService;
import com.soluvis.bake.api.cme.common.vo.Obj;
import com.soluvis.bake.api.cme.dn.vo.AddRangeDN;
import com.soluvis.bake.api.cme.dn.vo.DN;
import com.soluvis.bake.api.cme.place.vo.Place;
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
public class DNService {

	private final DNMapper dnMapper;
    private final CommonService commonService;
	private final SessionUtils sessionUtils;
    
    public ResponseTemplate searchDNList(DN params, String filter){
        ResponseTemplate rt = new ResponseTemplate();

        List<DN> search = dnMapper.selectDNList(params);

        if(StringUtils.isNotEmpty(filter)){
            rt.setList(filter(search, filter));
        } else {
            rt.setList(search);
        }
        return rt;
	}
    public ResponseTemplate searchDN(DN params){
        ResponseTemplate rt = new ResponseTemplate();
        DN search = dnMapper.selectDNById(params);

        rt.setList(List.of(search));
        return rt;
	}
    private List<DN> filter(List<DN> list, String filter) {
	    String keyword = filter.toLowerCase();

	    return list.stream()
	        .filter(item ->
	            (item.getNumber() != null && item.getNumber().toLowerCase().contains(keyword)) ||
	            (item.getAlias() != null && item.getAlias().toLowerCase().contains(keyword))
	        ).toList();
	}

    @Transactional
	public ResponseTemplate addDN(DN params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        DN search = dnMapper.selectDNByNumber(params);

        if(search == null){
            int executeCnt = dnMapper.insertDN(params, userCd);
            Obj obj = new Obj();
            obj.setDbid(params.getDbid());
            obj.setTypeName("DN");
            obj.setName(params.getNumber());
            commonService.saveObject(obj, userCd);
            rt.setExecuteCnt(executeCnt);
            rt.setList(List.of(params));
        } else {
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("duplicated");
            rt.setResponseMessage("이미 존재하는 DN입니다.");
            rt.setDetailMsg("number:"+params.getNumber());
        }
		return rt;
	}

    @Transactional
    public ResponseTemplate updateDN(DN params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        DN search = dnMapper.selectDNByNumber(params);

        if(search != null && !Objects.equals(search.getDbid(), params.getDbid())){
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("duplicated");
            rt.setResponseMessage("이미 이름이 존재하는 DN입니다.");
            rt.setDetailMsg("dbid:"+search.getDbid()+" number:"+params.getNumber());
            return rt;
        }

        int executeCnt = dnMapper.updateDN(params, userCd);
        rt.setExecuteCnt(executeCnt);

        if(executeCnt < 1){
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("empty");
            rt.setResponseMessage("해당되는 DN가 없습니다.");
            rt.setDetailMsg("number:"+params.getNumber());
            return rt;
        }

        Obj obj = new Obj();
        obj.setDbid(params.getDbid());
        obj.setName(params.getNumber());
        commonService.saveObject(obj, userCd);

		return rt;
	}

    @Transactional
    public ResponseTemplate removeDN(List<DN> params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        for (DN dn : params) {
            if(commonService.checkDependency(dn.getDbid())){
                rt.setHttpStatus(HttpStatus.BAD_REQUEST);
                rt.setResponseCode("dependency");
                rt.setResponseMessage("해당 자원은 사용되고 있습니다. 사용 해제 후 삭제해 주시기 바랍니다.");
                rt.setDetailMsg(dn.getNumber());
                return rt;
            }
        }
        int executeCnt = 0;
        for (DN dn : params) {
            executeCnt += dnMapper.deleteDN(dn, userCd);

            Obj obj = new Obj();
            obj.setDbid(dn.getDbid());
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
    public ResponseTemplate addRangeDN(AddRangeDN req) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        if(!req.validate()) {
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("validate");
            rt.setResponseMessage("입력 정보가 잘못 되었습니다.");
            rt.setDetailMsg(req.toString());
            return rt;
        }

        List<String> numberList = new ArrayList<>();
        String base = req.getStart();
        int iBase = Integer.parseInt(base);
        int baseLen = base.length();
        for (int i = 0; i< req.getCount(); i++) {
            int iCurrent = iBase + (i*req.getIncrement());
            String current = Integer.toString(iCurrent);
            current = StringUtils.leftPad(current, baseLen, '0');
            current = req.getPrefix() + current + req.getSuffix();
            numberList.add(current);
        }

        Map<String, Object> dbParams = new HashMap<>();
        dbParams.put("numberList", numberList);
        dbParams.put("tenantId", req.getTenantId());
        dbParams.put("switchId", req.getSwitchId());
        List<String> duplicatedList = dnMapper.selectDNDuplicateCheck(dbParams);

        if(!duplicatedList.isEmpty()){
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("duplicated");
            rt.setResponseMessage("이미 존재하는 DN입니다.");
            rt.setDetailMsg(String.join(", ", duplicatedList));
            return rt;
        }

        int executeCnt = 0;
        for(String number : numberList){
            DN dn = new DN();
            dn.setTenantId(req.getTenantId());
            dn.setSwitchId(req.getSwitchId());
            dn.setNumber(number);
            dn.setDnTypeId(req.getDnTypeId());
            dn.setState("Y");

            executeCnt += dnMapper.insertDN(dn, userCd);
            Obj obj = new Obj();
            obj.setDbid(dn.getDbid());
            obj.setTypeName("DN");
            obj.setName(number);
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

    public ResponseTemplate searchChildDN(long parentId) {
        ResponseTemplate rt = new ResponseTemplate();
        List<DN> search = dnMapper.selectChildDN(parentId);
        rt.setList(search);
        return rt;
    }
}