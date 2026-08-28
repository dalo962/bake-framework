package com.soluvis.bake.api.cme.type;

import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface CTypeMapper {
	List<CType> selectTypeList(CType type);
	int insertType(CType type, String userCd);
	int updateType(CType type, String userCd);
	int deleteType(CType type);

    List<CType> selectGroupCode();
}