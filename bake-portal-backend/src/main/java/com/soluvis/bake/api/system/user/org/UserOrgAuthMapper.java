package com.soluvis.bake.api.system.user.org;

import com.soluvis.bake.api.system.user.org.vo.UserOrgAuth;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Map;

@Mapper
public interface UserOrgAuthMapper {
    List<UserOrgAuth> selectUserOrgAuth(Long userId);
    int insertUserOrgAuth(UserOrgAuth userOrgAuth, String userCd);
    int deleteUserOrgAuth(UserOrgAuth userOrgAuth);
}
