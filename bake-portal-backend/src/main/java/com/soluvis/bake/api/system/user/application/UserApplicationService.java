package com.soluvis.bake.api.system.user.application;

import com.soluvis.bake.api.system.user.application.vo.ApplicationToUserRequest;
import com.soluvis.bake.api.system.user.application.vo.UserApplication;
import com.soluvis.bake.api.system.user.auth.UserAuth;
import com.soluvis.bake.api.system.user.auth.UserAuthService;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.SessionUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserApplicationService {

	private final UserApplicationMapper userApplicationMapper;
    private final UserAuthService userAuthService;
	private final SessionUtils sessionUtils;

	public ResponseTemplate searchUserApplication(long id){
        ResponseTemplate rt = new ResponseTemplate();
        List<UserApplication> search = userApplicationMapper.selectUserApplication(id);
        rt.setList(search);
        return rt;
	}

    /**
     * 사용자에게 어플리케이션 및 권한을 추가한다.
     *
     * 1. 파라미터로 userId와 applicationList를 받는다.
     * 2. ds_user_application에 데이터 삽입
     * 3. ds_user_auth에 데이터 삽입
     * - 데이터 삽입 시 각 어플리케이션의 최소 권한으로 세팅
     */
    @Transactional
    public ResponseTemplate addUserApplication(ApplicationToUserRequest params) {
        String userCd = sessionUtils.getUserCd();
        ResponseTemplate rt = new ResponseTemplate();

        List<UserApplication> userApplicationList = params.getUserApplicationList();
        long userId = params.getUserId();

        int executeCnt = 0;
        for (UserApplication n : userApplicationList) {
            UserApplication userApplication = new UserApplication();
            userApplication.setUserId(userId);
            userApplication.setApplicationId(n.getApplicationId());
            executeCnt += userApplicationMapper.insertUserApplication(userApplication, userCd);

            UserAuth userAuth = new UserAuth();
            userAuth.setUserId(userId);
            userAuth.setApplicationId(n.getApplicationId());
            userAuthService.createUserAuth(userAuth);
        }
        rt.setExecuteCnt(executeCnt);

        return rt;
    }
    @Transactional
    public ResponseTemplate changeUserApplication(UserApplication userApplication) {
        String userCd = sessionUtils.getUserCd();
        ResponseTemplate rt = new ResponseTemplate();
        int executeCnt = userApplicationMapper.updateUserApplication(userApplication, userCd);
        rt.setExecuteCnt(executeCnt);

        return rt;
    }

    @Transactional
    public ResponseTemplate removeUserApplication(ApplicationToUserRequest params) {
        ResponseTemplate rt = new ResponseTemplate();

        List<UserApplication> userApplicationList = params.getUserApplicationList();
        long userId = params.getUserId();

        int executeCnt = 0;
        for (UserApplication n : userApplicationList) {
            UserApplication userApplication = new UserApplication();
            userApplication.setUserId(userId);
            userApplication.setApplicationId(n.getApplicationId());
            executeCnt += userApplicationMapper.deleteUserApplication(userApplication);

            UserAuth userAuth = new UserAuth();
            userAuth.setUserId(userId);
            userAuth.setApplicationId(n.getApplicationId());
            userAuthService.removeUserAuth(userAuth);
        }
        rt.setExecuteCnt(executeCnt);

        return rt;
    }

    @Transactional
    public ResponseTemplate removeUserApplicationAll(Long userId) {
        ResponseTemplate rt = new ResponseTemplate();
        UserApplication userApplication = new UserApplication();
        userApplication.setUserId(userId);
        int executeCnt = userApplicationMapper.deleteUserApplication(userApplication);
        rt.setExecuteCnt(executeCnt);

        return rt;
    }
}
