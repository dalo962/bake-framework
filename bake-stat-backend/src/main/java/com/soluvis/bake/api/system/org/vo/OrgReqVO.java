package com.soluvis.bake.api.system.org.vo;

import lombok.Data;

import java.util.List;

@Data
public class OrgReqVO {
	private List<Org> list;
    private List<Org> deletedList;
}
