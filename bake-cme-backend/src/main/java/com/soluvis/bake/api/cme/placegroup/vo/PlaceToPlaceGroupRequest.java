package com.soluvis.bake.api.cme.placegroup.vo;

import com.soluvis.bake.api.cme.dn.vo.DN;
import com.soluvis.bake.api.cme.place.vo.Place;
import lombok.Data;

import java.util.List;

@Data
public class PlaceToPlaceGroupRequest {
	private List<Place> placeList;
    private Long placeGroupId;
}
