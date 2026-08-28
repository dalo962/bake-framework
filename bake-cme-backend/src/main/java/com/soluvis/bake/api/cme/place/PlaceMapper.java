package com.soluvis.bake.api.cme.place;

import com.soluvis.bake.api.cme.place.vo.Place;
import com.soluvis.bake.api.cme.skill.Skill;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface PlaceMapper {
	List<Place> selectPlaceList(Place place);
    Place selectPlaceById(Place place);
    Place selectPlaceByName(Place place);

	int insertPlace(Place place, String userCd);
	int updatePlace(Place place, String userCd);
	int deletePlace(Place place, String userCd);

    List<Place> selectChildPlace(long parentId);
}