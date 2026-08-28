package com.soluvis.bake.api.system.org.company;

import com.soluvis.bake.api.system.org.OrgMapper;
import com.soluvis.bake.api.system.org.vo.Org;
import com.soluvis.bake.api.system.org.vo.OrgReqVO;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.security.SessionUser;
import com.soluvis.bake.core.util.SessionUtils;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class CompanyService {

	private static final Logger logger = LoggerFactory.getLogger(CompanyService.class);

    private final CompanyMapper companyMapper;
	private final OrgMapper orgMapper;
	private final SessionUtils sessionUtils;

    public ResponseTemplate searchCompanyList(Map<String, Object> params) {
        ResponseTemplate rt = new ResponseTemplate();

        List<Org> orgList = companyMapper.selectCompany(params);

        rt.setList(orgList);
        return rt;
    }

    public ResponseTemplate addCompany(Org org) {
        String userCd = sessionUtils.getUserCd();
        ResponseTemplate rt = new ResponseTemplate();
        
        Map<String,Object> map = new HashMap<>();
        map.put("name", org.getName());
        List<Org> list = companyMapper.selectCompany(map);
        
        if(!list.isEmpty()){
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("duplicated");
            rt.setResponseMessage("이미 이름이 존재하는 Company입니다.");
            rt.setDetailMsg("name:"+org.getName());
            return rt;
        }
        
        int executeCnt = orgMapper.insertOrg(org, userCd);
        rt.setExecuteCnt(executeCnt);
        return rt;
	}
    
    @Transactional
    public ResponseTemplate removeCompany(List<Org> params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        int executeCnt = 0;
        for (Org org : params) {
            executeCnt += companyMapper.deleteCompany(org, userCd);
            rt.setResponseMessage("Company 삭제가 완료되었습니다.");
            rt.setDetailMsg("총 삭제 조직:"+executeCnt);
        }
        rt.setExecuteCnt(executeCnt);

		return rt;
	}
}
