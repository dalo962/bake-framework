package com.soluvis.bake.api.system.program;

import com.soluvis.bake.api.system.menu.vo.AuthGroupMap;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Map;

@Mapper
public interface ProgramMapper {

	List<Program> selectProgram(Map<String,Object> params);
	int saveProgram(Program program, String userCd);
	int deleteProgram(Program program);
	int deleteAuthGroupMap(List<Long> list);
	int updateMenuProgCdNull(Program program, String userCd);

	List<AuthGroupMap> selectAuthGroupMap(Map<String,Object> params);
	int updateMenuProgCd(Program asisProgram, Program tobeProgram, String userCd);
}