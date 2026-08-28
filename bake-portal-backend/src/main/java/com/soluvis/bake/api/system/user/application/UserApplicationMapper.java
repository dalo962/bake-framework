package com.soluvis.bake.api.system.user.application;

import com.soluvis.bake.api.system.user.application.vo.UserApplication;
import com.soluvis.bake.api.system.user.auth.UserAuth;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface UserApplicationMapper {
    List<UserApplication> selectUserApplication(Long userId);
	int insertUserApplication(UserApplication userApplication, String userCd);
    int updateUserApplication(UserApplication userApplication, String userCd);
    int deleteUserApplication(UserApplication userApplication);
}
