package com.soluvis.bake.api.system.menu;

import com.soluvis.bake.api.system.menu.vo.AuthGroupMap;
import com.soluvis.bake.api.system.menu.vo.Menu;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Map;

@Mapper
public interface MenuMapper {
	List<Menu> selectMenu(Map<String,Object> params);
    int insertMenu(Menu menu, String userCd);
    int updateMenu(Menu menu, String userCd);
	int updateMenuProgram(Menu menu, String userCd);
    int updateMenuPopup(Menu menu, String userCd);

	int deleteMenu(Menu menu);

	List<Long> selectLoginMenuId(Map<String,Object> params);
	List<Long> selectMenuId(Map<String,Object> params);

	List<AuthGroupMap> selectAuthGroupMap(Map<String,Object> params);
	int mergeAuthGroupMap(AuthGroupMap authGroupMap, String userCd);
	int deleteAuthGroupMap(AuthGroupMap authGroupMap);
}
