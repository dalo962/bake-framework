package com.soluvis.bake.api.system.menu.vo;

import lombok.Data;

import java.util.List;

@Data
public class MenuReqVO {
	private List<Menu> list;

    private List<Menu> deletedList;
}
