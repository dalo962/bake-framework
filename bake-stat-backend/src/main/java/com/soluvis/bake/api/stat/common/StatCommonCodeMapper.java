package com.soluvis.bake.api.stat.common;

import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Map;

@Mapper
public interface StatCommonCodeMapper {
	List<StatCommonCode> selectStatCommonCode(Map<String,Object> params);
	List<StatCommonCode> selectCodeGroup();

    List<StatCommonCode> selectAgentStatusPrivate(Long userId);

	int mergeStatCommonCode(StatCommonCode commonCode, String userCd);
	int deleteStatCommonCode(StatCommonCode commonCode);
}
