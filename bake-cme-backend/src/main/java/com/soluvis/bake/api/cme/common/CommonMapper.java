package com.soluvis.bake.api.cme.common;

import com.soluvis.bake.api.cme.common.vo.*;
import com.soluvis.bake.api.cme.type.CType;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface CommonMapper {
    List<CType> selectType(CType type);
    List<Dependency> selectDependency(Long dbid);
	int mergeObject(Obj obj, String userCd);
	int deleteObject(Obj obj, String userCd);

    int insertObjectToObject(ObjectToObject oto, String userCd);
    int deleteObjectToObject(ObjectToObject oto, String userCd);

    List<Annex> selectAnnex(Long dbid);
    int mergeAnnex(Annex annex, String userCd);
	int deleteAnnex(Annex annex);

}