package com.soluvis.bake.api.system.commoncode;

import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Map;

@Mapper
public interface CommonCodeMapper {
	List<CommonCode> selectCommonCode(Map<String,Object> params);
	List<CommonCode> selectCodeGroup();

	int mergeCommonCode(CommonCode commonCode, String userCd);
	int deleteCommonCode(CommonCode commonCode);
}
