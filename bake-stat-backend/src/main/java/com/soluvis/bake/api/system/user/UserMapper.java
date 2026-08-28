package com.soluvis.bake.api.system.user;

import com.soluvis.bake.api.system.user.vo.User;
import com.soluvis.bake.api.system.user.vo.UserSearchRequest;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Map;

@Mapper
public interface UserMapper {
	List<User> selectUser(UserSearchRequest params);
}
