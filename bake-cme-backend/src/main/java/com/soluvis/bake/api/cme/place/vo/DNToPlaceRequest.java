package com.soluvis.bake.api.cme.place.vo;

import com.soluvis.bake.api.cme.dn.vo.DN;
import lombok.Data;

import java.util.List;

@Data
public class DNToPlaceRequest {
	private List<DN> dnList;
    private Long placeId;
}
