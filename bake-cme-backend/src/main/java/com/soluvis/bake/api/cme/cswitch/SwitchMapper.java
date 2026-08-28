package com.soluvis.bake.api.cme.cswitch;

import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface SwitchMapper {
	List<Switch> selectSwitchList(Switch cSwitch);
    Switch selectSwitchById(Switch cSwitch);
    Switch selectSwitchByName(Switch cSwitch);
	int insertSwitch(Switch cSwitch, String userCd);
	int updateSwitch(Switch cSwitch, String userCd);
	int deleteSwitch(Switch cSwitch, String userCd);
}