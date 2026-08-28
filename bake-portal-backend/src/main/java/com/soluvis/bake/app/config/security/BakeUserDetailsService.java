package com.soluvis.bake.app.config.security;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import com.soluvis.bake.api.system.user.User;
import com.soluvis.bake.api.system.user.UserService;
import com.soluvis.bake.api.system.user.auth.UserAuth;
import com.soluvis.bake.api.system.user.auth.UserAuthService;
import org.apache.commons.lang3.StringUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.soluvis.bake.core.security.SessionUser;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class BakeUserDetailsService implements UserDetailsService{

	static final Logger logger = LoggerFactory.getLogger(BakeUserDetailsService.class);

	private final UserService userService;
    private final UserAuthService userAuthService;

	@Override
	public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
		logger.info("loadUserByUsername {}", username);
        User paramUser = new User();
        paramUser.setUserCd(username);
		List<User> userList = userService.searchUser(paramUser).getList().stream()
                .map(User.class::cast)
                .toList();

		if(userList.isEmpty()) {
			throw new UsernameNotFoundException("사용자 정보를 확인하세요.");
		}

        User user = userList.getFirst();

		List<UserAuth> userAuthList = userAuthService.searchUserAuth(user.getId()).getList().stream()
                .map(UserAuth.class::cast)
                .toList();

		if(userAuthList.isEmpty()) {
			throw new UsernameNotFoundException("사용자 권한 정보를 확인하세요.");
		}

		SessionUser sessionUser = new SessionUser();
        sessionUser.setId(user.getId());
        sessionUser.setUserCd(user.getUserCd());
        sessionUser.setUserNm(user.getUserNm());
        sessionUser.setUserPs(user.getUserPs());
        sessionUser.setAuthList(userAuthList.stream().map(UserAuth::getAuthId).toList());
		return sessionUser;
	}
}
