package com.soluvis.bake.api.system.user.auth;

import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface UserAuthMapper {
	List<UserAuth> selectUserAuth(UserAuth userAuth);
	int insertUserAuth(UserAuth userAuth, String userCd);
    int updateUserAuth(UserAuth userAuth, String userCd);
	int deleteUserAuth(UserAuth userAuth);

    Long selectMinAuthId(Long ApplicationId);
}
