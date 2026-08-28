package com.soluvis.bake.api.system.log;

import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface ErrorLogMapper {
	List<ErrorLog> selectErrorLog(String startDate, String endDate);
	int insertErrorLog(ErrorLog errorLog);
	int deleteErrorLog(String id);
	int deleteAllErrorLog();
}
