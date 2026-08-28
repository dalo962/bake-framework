package com.soluvis.bake.api.cme.placegroup;

import com.soluvis.bake.api.cme.placegroup.vo.PlaceGroup;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface PlaceGroupMapper {
	List<PlaceGroup> selectPlaceGroupList(PlaceGroup placeGroup);
    PlaceGroup selectPlaceGroupById(PlaceGroup placeGroup);
    PlaceGroup selectPlaceGroupByName(PlaceGroup placeGroup);

	int insertPlaceGroup(PlaceGroup placeGroup, String userCd);
	int updatePlaceGroup(PlaceGroup placeGroup, String userCd);
	int deletePlaceGroup(PlaceGroup placeGroup, String userCd);
}