package com.soluvis.bake.api.system.user.auth;

import com.soluvis.bake.api.system.user.User;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.SessionUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserAuthService {

	private final UserAuthMapper userAuthMapper;
	private final SessionUtils sessionUtils;

	public ResponseTemplate searchMyAuth() {
        ResponseTemplate rt = new ResponseTemplate();
        UserAuth userAuth = new  UserAuth();
        userAuth.setUserId(sessionUtils.getId());
        List<UserAuth> search = userAuthMapper.selectUserAuth(userAuth);
        rt.setList(search);
		return rt;
	}

	public ResponseTemplate searchUserAuth(Long userId) {
        ResponseTemplate rt = new ResponseTemplate();
        UserAuth userAuth = new  UserAuth();
        userAuth.setUserId(userId);
        List<UserAuth> search = userAuthMapper.selectUserAuth(userAuth);
        rt.setList(search);
		return rt;
	}

	public ResponseTemplate createUserAuth(UserAuth params) {
        ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();
        params.setAuthId(searchMinAuthId(params.getApplicationId()));
        int executeCnt = userAuthMapper.insertUserAuth(params, userCd);
        rt.setExecuteCnt(executeCnt);
		return rt;
	}

    public ResponseTemplate changeUserAuth(UserAuth params) {
        ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();
        int executeCnt = userAuthMapper.updateUserAuth(params, userCd);
        rt.setExecuteCnt(executeCnt);
		return rt;
	}

	public ResponseTemplate removeUserAuth(UserAuth params) {
        ResponseTemplate rt = new ResponseTemplate();
        int executeCnt = userAuthMapper.deleteUserAuth(params);
        rt.setExecuteCnt(executeCnt);
		return rt;
	}

    private Long searchMinAuthId(Long applicationId) {
        return userAuthMapper.selectMinAuthId(applicationId);
    }
}
