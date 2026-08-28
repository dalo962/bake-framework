package com.soluvis.bake.api.system.user.org;

import com.soluvis.bake.api.system.user.org.vo.UserOrgAuth;
import com.soluvis.bake.api.system.user.org.vo.UserOrgAuthReqVO;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.SessionUtils;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class UserOrgAuthService {

	private static final Logger logger = LoggerFactory.getLogger(UserOrgAuthService.class);

    private final UserOrgAuthMapper userOrgAuthMapper;
	private final SessionUtils sessionUtils;

    public ResponseTemplate searchUserOrgAuthList(Long userId) {
        ResponseTemplate rt = new ResponseTemplate();

        List<UserOrgAuth> orgList = userOrgAuthMapper.selectUserOrgAuth(userId);

        rt.setList(orgList);
        return rt;
    }

    /**
     * -- 사용자의 조직 권한 저장
     *
     * 1. 사용자 조직권한 전체 삭제
     * 2. 파라미터로 받은 조직권한 추가
     */
    public ResponseTemplate saveUserOrgAuthList(UserOrgAuthReqVO req) {
        String userCd = sessionUtils.getUserCd();
        ResponseTemplate rt = new ResponseTemplate();

        List<UserOrgAuth> userOrgAuthList = req.getUserOrgAuthList();

        UserOrgAuth deleteParam = new UserOrgAuth();
        deleteParam.setUserId(req.getId());
        deleteParam.setCompanyId(req.getCompanyId());
        userOrgAuthMapper.deleteUserOrgAuth(deleteParam);

        int executeCnt = 0;
        for(UserOrgAuth userOrgAuth : userOrgAuthList){
            userOrgAuth.setUserId(req.getId());
            userOrgAuth.setCompanyId(req.getCompanyId());
            executeCnt += userOrgAuthMapper.insertUserOrgAuth(userOrgAuth, userCd);
        }

        rt.setExecuteCnt(executeCnt);
        return rt;
	}
    
    @Transactional
    public ResponseTemplate removeUserOrgAuthList(UserOrgAuthReqVO req) {
		 String userCd = sessionUtils.getUserCd();
        ResponseTemplate rt = new ResponseTemplate();

       List<UserOrgAuth> userOrgAuthList = req.getUserOrgAuthList();

        int executeCnt = 0;
        for(UserOrgAuth userOrgAuth : userOrgAuthList){
            userOrgAuth.setUserId(req.getId());
            executeCnt += userOrgAuthMapper.deleteUserOrgAuth(userOrgAuth);
        }

        rt.setExecuteCnt(executeCnt);
        return rt;
	}
}
