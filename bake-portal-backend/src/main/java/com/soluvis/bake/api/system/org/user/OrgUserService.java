package com.soluvis.bake.api.system.org.user;

import com.soluvis.bake.api.system.org.user.vo.OrgUser;
import com.soluvis.bake.api.system.org.user.vo.OrgUserReqVO;
import com.soluvis.bake.api.system.org.user.vo.OrgUserSearchRequest;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.SessionUtils;
import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.StringUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class OrgUserService {

	private static final Logger logger = LoggerFactory.getLogger(OrgUserService.class);

    private final OrgUserMapper orgUserMapper;
	private final SessionUtils sessionUtils;

    public ResponseTemplate searchOrgUserList(OrgUserSearchRequest params) {
        ResponseTemplate rt = new ResponseTemplate();

        List<OrgUser> list = orgUserMapper.selectOrgUser(params);

        if(StringUtils.isNotEmpty(params.getFilter())) {
        	list = filter(list, params.getFilter());
        }
        rt.setList(list);
        return rt;
    }
    private List<OrgUser> filter(List<OrgUser> list, String filter) {
	    String keyword = filter.toLowerCase();

	    return list.stream()
	        .filter(item ->
	            (item.getUserCd() != null && item.getUserCd().toLowerCase().contains(keyword)) ||
	            (item.getUserNm() != null && item.getUserNm().toLowerCase().contains(keyword))
	        ).toList();
	}

    public ResponseTemplate saveOrgUserList(OrgUserReqVO req) {
        String userCd = sessionUtils.getUserCd();
        ResponseTemplate rt = new ResponseTemplate();

        List<OrgUser> orgUserList = req.getOrgUserList();

        int executeCnt = 0;
        for(OrgUser orgUser : orgUserList){
            orgUser.setOrgId(req.getId());
            executeCnt += orgUserMapper.updateOrgUser(orgUser, userCd);
        }

        rt.setExecuteCnt(executeCnt);
        return rt;
	}
    
    @Transactional
    public ResponseTemplate removeOrgUser(OrgUserReqVO req) {
		 String userCd = sessionUtils.getUserCd();
        ResponseTemplate rt = new ResponseTemplate();

       List<OrgUser> orgUserList = req.getOrgUserList();

        int executeCnt = 0;
        for(OrgUser orgUser : orgUserList){
            orgUser.setOrgId(req.getId());
            executeCnt += orgUserMapper.deleteOrgUser(orgUser, userCd);
        }

        rt.setExecuteCnt(executeCnt);
        return rt;
	}
}
