package com.soluvis.bake.api.system.user;

import com.soluvis.bake.api.system.user.auth.UserAuth;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Map;

@Mapper
public interface UserMapper {
	List<User> selectUser(Map<String,Object> params);
	int insertUser(User user, String userCd);
    int updateUser(User user, String userCd);
	int deleteUser(User user, String userCd);
}
