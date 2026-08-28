package com.soluvis.bake.api.system.auth;

import com.soluvis.bake.api.system.auth.vo.Auth;
import com.soluvis.bake.api.system.auth.vo.AuthChildMenu;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface AuthMapper {
	List<Auth> selectAuthList(Auth auth);
    Auth selectAuthById(Auth auth);
    Auth selectAuthByNumber(Auth auth);
	int insertAuth(Auth auth, String userCd);
	int updateAuth(Auth auth, String userCd);
	int deleteAuth(Auth auth, String userCd);

    List<AuthChildMenu> selectChildMenu(Auth auth);
    List<Auth> selectApplicationAuth(long applicationId);
}