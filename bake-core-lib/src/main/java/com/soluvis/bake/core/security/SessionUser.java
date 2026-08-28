package com.soluvis.bake.core.security;

import java.io.Serial;
import java.util.ArrayList;
import java.util.Collection;
import java.util.List;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import lombok.Data;

/**
 * 클래스 설명	: JWT Token으로 관리 할 사용자 정보
 * @Class Name 	: SessionUser
 * @date   		: 2025. 10. 23.
 * @author   	: kriverds
 * @version		: 1.0
 * ----------------------------------------
 * @notify
 *
 */
@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class SessionUser implements UserDetails{
	@Serial
    private static final long serialVersionUID = 1L;

    Long id;
	String userCd;
	String userNm;
	String userPs;
    List<Long> authList;
    String orgCode;
    List<String> orgAuthList;

    /**
     * 권한은 Spring Security가 아니라 별도 시스템(DB 컬럼)으로 처리함
     */
	@Override
	public Collection<? extends GrantedAuthority> getAuthorities() {
        return new ArrayList<SimpleGrantedAuthority>();
	}
	@Override
	public String getPassword() {
		return userPs;
	}
	@Override
	public String getUsername() {
		return userCd;
	}

}
