package com.soluvis.bake.core.util;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

import com.soluvis.bake.core.security.SessionUser;

/**
 * 클래스 설명	: Security 인증정보에서 사용자 정보 관리
 * @Class Name 	: SessionUtils
 * @date   		: 2025. 11. 14.
 * @author   	: kriverds
 * @version		: 1.0
 * ----------------------------------------
 * @notify
 *
 */
@Component
public class SessionUtils {

	/**
	 * 메서드 설명	: SessionUser 가져오기
	 * @Method Name : getCurrentUser
	 * @date   		: 2025. 11. 14.
	 * @author   	: kriverds
	 * @version		: 1.0
	 * ----------------------------------------
	 * @notify
	 *
	 */
	public SessionUser getCurrentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

        if (authentication == null || !authentication.isAuthenticated()) {
            return null;
        }

        Object principal = authentication.getPrincipal();

        if (principal instanceof SessionUser sessionUser) {
            return sessionUser;
        }

        return null;
    }

	/**
	 * 메서드 설명	: UserCd 가져오기
	 * @Method Name : getUserCd
	 * @date   		: 2025. 11. 14.
	 * @author   	: kriverds
	 * @version		: 1.0
	 * ----------------------------------------
	 * @notify
	 *
	 */
	public String getUserCd() {
		SessionUser user = getCurrentUser();
		if(user != null) {
			return user.getUserCd();
		}
		return null;
	}

    public Long getId() {
		SessionUser user = getCurrentUser();
		if(user != null) {
			return user.getId();
		}
		return null;
	}

}
