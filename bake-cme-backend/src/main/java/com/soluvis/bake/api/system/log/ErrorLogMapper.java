package com.soluvis.bake.api.system.log;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface ErrorLogMapper {
	int insertErrorLog(ErrorLog errorLog);
}
