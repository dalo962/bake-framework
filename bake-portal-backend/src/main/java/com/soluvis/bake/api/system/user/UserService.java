package com.soluvis.bake.api.system.user;

import com.soluvis.bake.api.system.user.application.UserApplicationService;
import com.soluvis.bake.api.system.user.auth.UserAuth;
import com.soluvis.bake.api.system.user.auth.UserAuthService;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.SessionUtils;
import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.StringUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class UserService {

	private static final Logger logger = LoggerFactory.getLogger(UserService.class);

	private final UserMapper userMapper;
	private final UserAuthService userAuthService;
    private final UserApplicationService userApplicationService;
	private final SessionUtils sessionUtils;
	private final PasswordEncoder bCryptPasswordEncoder;

	public ResponseTemplate searchUserList(List<Long> orgIdList, String filter) {
        ResponseTemplate rt = new ResponseTemplate();

        Map<String,Object> dbParams = new HashMap<>();
        dbParams.put("orgIdList", orgIdList);

        List<User> list = userMapper.selectUser(dbParams);

        if(StringUtils.isNotEmpty(filter)) {
        	list = filter(list, filter);
        }
        rt.setList(list);
        return rt;
    }

	public ResponseTemplate searchUser(User user) {
        ResponseTemplate rt = new ResponseTemplate();

        Map<String,Object> dbParams = new HashMap<>();
        dbParams.put("id", user.getId());
        dbParams.put("userCd", user.getUserCd());
		List<User> list = userMapper.selectUser(dbParams);

        User resultUser;
		if(!list.isEmpty()) {
			resultUser = list.getFirst();
		} else {
            resultUser = new User();
        }

        rt.setList(List.of(resultUser));
        return rt;
	}

    @Transactional
	public ResponseTemplate addUser(User params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

		List<User> searchUserList = userMapper.selectUser(Map.of("userCd", params.getUserCd()));

        if(searchUserList.isEmpty()){
            params.setUserPs(bCryptPasswordEncoder.encode(params.getUserPs()));
            int executeCnt = userMapper.insertUser(params, userCd);
            rt.setExecuteCnt(executeCnt);
            rt.setList(List.of(params));
        } else {
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("duplicated");
            rt.setResponseMessage("이미 존재하는 ID입니다.");
            rt.setDetailMsg("ID:"+params.getUserCd()+" name:"+params.getUserNm());
        }
		return rt;
	}

    @Transactional
    public ResponseTemplate updateUser(User params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        int executeCnt = userMapper.updateUser(params, userCd);
        rt.setExecuteCnt(executeCnt);

        if(executeCnt < 1){
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("empty");
            rt.setResponseMessage("해당되는 사용자가 없습니다.");
            rt.setDetailMsg("ID:"+params.getUserCd());
            return rt;
        }

		return rt;
	}

    /**
     * 사용자 삭제
     *
     * 1. 사용자 권한 삭제
     * 2. 사용자 어플리케이션 삭제
     * 3. 사용자 삭제
     */
	@Transactional
	public ResponseTemplate removeUser(List<User> params) {
        ResponseTemplate rt = new ResponseTemplate();
        String userCd = sessionUtils.getUserCd();

        int executeCnt = 0;
        for(User user : params) {
            UserAuth userAuth = new UserAuth();
            userAuth.setUserId(user.getId());
			userAuthService.removeUserAuth(userAuth);
            userApplicationService.removeUserApplicationAll(user.getId());

            executeCnt += userMapper.deleteUser(user, userCd);
        }
        rt.setExecuteCnt(executeCnt);
        return rt;
	}

	private List<User> filter(List<User> list, String filter) {
	    String keyword = filter.toLowerCase();

	    return list.stream()
	        .filter(item ->
	            (item.getUserCd() != null && item.getUserCd().toLowerCase().contains(keyword)) ||
	            (item.getUserNm() != null && item.getUserNm().toLowerCase().contains(keyword))
	        ).toList();
	}
    

}
