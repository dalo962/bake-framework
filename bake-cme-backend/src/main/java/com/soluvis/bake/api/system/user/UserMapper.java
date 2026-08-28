package com.soluvis.bake.api.system.user;

import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Map;

@Mapper
public interface UserMapper {
	List<User> selectUser(Map<String,Object> params);
}
