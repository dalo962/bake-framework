package com.soluvis.bake.api.system.menu;

import com.soluvis.bake.api.system.menu.vo.AuthGroupMap;
import com.soluvis.bake.api.system.menu.vo.Menu;
import com.soluvis.bake.api.system.menu.vo.MenuReqVO;
import com.soluvis.bake.api.system.program.Program;
import com.soluvis.bake.api.system.user.User;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.security.SessionUser;
import com.soluvis.bake.core.util.ApplicationUtils;
import com.soluvis.bake.core.util.CommonUtils;
import com.soluvis.bake.core.util.SessionUtils;
import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.StringUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;

@Service
@RequiredArgsConstructor
public class MenuService {

	private static final Logger logger = LoggerFactory.getLogger(MenuService.class);

	private final MenuMapper menuMapper;
	private final SessionUtils sessionUtils;
    private final ApplicationUtils applicationUtils;

	/**
	 * 메서드 설명	: App Initialize 시 호출
	 * @Method Name : getAuthorizedMenuList
	 * @date   		: 2025. 11. 14.
	 * @author   	: kriverds
	 * @version		: 1.0
	 * ----------------------------------------
	 * @notify
	 *
	 */
    public ResponseTemplate searchAuthorizedMenuList(Long applicationId) {
        SessionUser sessionUser = sessionUtils.getCurrentUser();

        Map<String, Object> query = new HashMap<>();
        query.put("applicationId", applicationId);
        query.put("authList", sessionUser.getAuthList());

        List<Long> menuIds = menuMapper.selectLoginMenuId(query);

        if (menuIds.isEmpty()) {
            ResponseTemplate rt = new ResponseTemplate();
            rt.setList(List.of());
            return rt;
        }

        Map<String, Object> requestParams = new HashMap<>();
        requestParams.put("menuIds", menuIds);
        requestParams.put("menuOpen", false);

        return searchMenuList(requestParams);
    }

	/**
	 * 메서드 설명	: 메뉴 리스트 조회 후 hierarchy 구조로 변환
	 * @Method Name : get
	 * @date   		: 2025. 11. 14.
	 * @author   	: kriverds
	 * @version		: 1.0
	 * ----------------------------------------
	 * @param params
	 * @return
	 * @notify
	 *
	 */
	public ResponseTemplate searchMenuList(Map<String, Object> params) {
        ResponseTemplate rt = new ResponseTemplate();
        Long applicationId = CommonUtils.getOrDefault(params, "applicationId", 0L);
        String progCd = CommonUtils.getOrDefault(params, "progCd", "");
        List<Long> menuIds = CommonUtils.getOrDefault(params, "menuIds", List.of());
        String returnType = CommonUtils.getOrDefault(params, "returnType", "hierarchy");
        boolean menuOpen = CommonUtils.getOrDefault(params, "menuOpen", true);

        Map<String, Object> dbParams = new HashMap<>();
        dbParams.put("applicationId", applicationId);
        dbParams.put("progCd", progCd);

        List<Menu> menuList = menuMapper.selectMenu(dbParams);

        if (returnType.equals("hierarchy")) {
            List<Menu> hierarchyList = new ArrayList<>();
            List<Menu> filterList = new ArrayList<>();

            for (Menu menu : menuList) {
                menu.setOpen(menuOpen);
                if (!menuIds.isEmpty() && StringUtils.isNotEmpty(menu.getProgCd()) && !menuIds.contains(menu.getMenuId())) {
                    continue;
                }

                Menu parent = getParent(hierarchyList, menu);
                if (parent == null) {
                    hierarchyList.add(menu);
                } else {
                    parent.addChildren(menu);
                }
            }

            if (!menuIds.isEmpty()) {
                filterNoChildMenu(filterList, hierarchyList);
            } else {
                filterList.addAll(hierarchyList);
            }
            rt.setList(filterList);
            return rt;
        }
        rt.setList(menuList);
        return rt;
    }

	/**
	 * 메서드 설명	: child 없는 메뉴 최상위로
	 * @Method Name : filterNoChildMenu
	 * @date   		: 2025. 11. 14.
	 * @author   	: kriverds
	 * @version		: 1.0
	 * ----------------------------------------
	 * @notify
	 *
	 */
	private void filterNoChildMenu(List<Menu> filterList, List<Menu> startList) {
        if (!startList.isEmpty()) {
            for (Menu menu : startList) {
                if (hasTerminalMenu(menu)) {
                    Menu parent = getParent(filterList, menu);

                    if (parent == null) {
                        filterList.add(new Menu(menu));
                    } else {
                        parent.addChildren(new Menu(menu));
                    }
                }

                if (!menu.getChildren().isEmpty()) {
                    filterNoChildMenu(filterList, menu.getChildren());
                }
            }
        }
    }

	/**
	 * 메서드 설명	: 메뉴의 Parent메뉴 구하기
	 * @Method Name : getParent
	 * @date   		: 2025. 11. 14.
	 * @author   	: kriverds
	 * @version		: 1.0
	 * ----------------------------------------
	 * @notify
	 *
	 */
	private Menu getParent(List<Menu> menus, Menu menu) {
        Menu parent = menus.stream().filter(m -> m.getId().equals(menu.getParentId())).findAny().orElse(null);

        if (parent == null) {
            for (Menu _menu : menus) {
                parent = getParent(_menu.getChildren(), menu);

                if (parent != null) {
					break;
				}
            }
        }

        return parent;
    }

	/**
	 * 메서드 설명	: 실제 메뉴 여부
	 * @Method Name : hasTerminalMenu
	 * @date   		: 2025. 11. 14.
	 * @author   	: kriverds
	 * @version		: 1.0
	 * ----------------------------------------
	 * @notify
	 *
	 */
	private boolean hasTerminalMenu(Menu menu) {
        boolean hasTerminalMenu = false;

        if (!menu.getChildren().isEmpty()) {
            for (Menu _menu : menu.getChildren()) {
                hasTerminalMenu = hasTerminalMenu(_menu);

                if (hasTerminalMenu) {
                    return true;
                }
            }
        }

        if (!StringUtils.isEmpty(menu.getProgCd())) {
            hasTerminalMenu = true;
        }
        return hasTerminalMenu;
    }

	/**
	 * 메서드 설명	: 메뉴 저장 / 삭제
	 * @Method Name : saveMenu
	 * @date   		: 2025. 11. 14.
	 * @author   	: kriverds
	 * @version		: 1.0
	 * ----------------------------------------
	 * @notify
	 *
	 */
	@Transactional
    public ResponseTemplate saveMenuList(MenuReqVO menuVO) {
        ResponseTemplate rt = new ResponseTemplate();
		saveMenuList(menuVO.getList());
		removeMenuList(menuVO.getDeletedList());
        return rt;
    }

	/**
	 * 메서드 설명	: 메뉴 트리 저장
	 * @Method Name : saveMenu
	 * @date   		: 2025. 11. 14.
	 * @author   	: kriverds
	 * @version		: 1.0
	 * ----------------------------------------
	 * @notify
	 *
	 */
	private void saveMenuList(List<Menu> menus) {
		String userCd = sessionUtils.getUserCd();
        logger.info("{}", menus);
		if(!menus.isEmpty()) {
			menus.forEach(m -> {
				if(StringUtils.isEmpty(m.getProgCd())) {
					m.setProgCd(null);
				}
				if(m.getMenuLevel() == null || m.getMenuLevel() == 0) {
					m.setParentId(null);
				}

                if(m.getCreated()) {
                    menuMapper.insertMenu(m, userCd);
                } else if(m.getModified()) {
                    menuMapper.updateMenu(m, userCd);
                }
			});

	        menus.stream().filter(menu -> !menu.getChildren().isEmpty()).forEach(menu -> {
	            menu.getChildren().forEach(mc -> mc.setParentId(menu.getId()));
	            saveMenuList(menu.getChildren());
	        });
		}
    }

	/**
	 * 메서드 설명	: 메뉴 트리 삭제
	 * @Method Name : deleteMenu
	 * @date   		: 2025. 11. 14.
	 * @author   	: kriverds
	 * @version		: 1.0
	 * ----------------------------------------
	 * @notify
	 *
	 */
	private void removeMenuList(List<Menu> menus) {
    	if(!menus.isEmpty()){
    		menus.forEach(menuMapper::deleteMenu);
            menus.stream().filter(menu -> !menu.getChildren().isEmpty()).forEach(menu -> removeMenuList(menu.getChildren()));
    	}
    }

	/**
	 * 메서드 설명	: 메뉴 수정
	 * @Method Name : updateMenu
	 * @date   		: 2025. 11. 14.
	 * @author   	: kriverds
	 * @version		: 1.0
	 * ----------------------------------------
	 * @notify
	 *
	 */
    @Transactional
    public ResponseTemplate updateMenuDetail(long id, Menu menu) {
        ResponseTemplate rt = new ResponseTemplate();
        updateMenuProgram(id, menu);
        updateMenuPopup(id, menu);
        return rt;
    }

    public ResponseTemplate updateMenuProgram(long id, Menu menu) {
        ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();
		logger.info("{} {}", id, menu);
		int result = menuMapper.updateMenuProgram(menu, userCd);
        rt.setExecuteCnt(result);
        return rt;
    }
    public ResponseTemplate updateMenuPopup(long id, Menu menu) {
        ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();
		logger.info("{} {}", id, menu);
		int result = menuMapper.updateMenuPopup(menu, userCd);
        rt.setExecuteCnt(result);
        return rt;
    }

	/**
	 * 메서드 설명	: 권한그룹 리스트 조회
	 * @Method Name : searchAuthGroupMenuList
	 * @date   		: 2025. 11. 14.
	 * @author   	: kriverds
	 * @version		: 1.0
	 * ----------------------------------------
	 * @notify
	 *
	 */
	public ResponseTemplate searchAuthGroupMenuList(Map<String,Object> params){
        ResponseTemplate rt = new ResponseTemplate();
		long menuId = CommonUtils.getOrDefault(params, "menuId", 0L);

		Map<String, Object> dbParams = new HashMap<>();
		dbParams.put("menuId", menuId);

        List<Menu> menuList = menuMapper.selectMenu(params);
        Program program = menuList.isEmpty()?null:menuList.getFirst().getProgram();
		List<AuthGroupMap> list = menuMapper.selectAuthGroupMap(dbParams);

        Map<String, Object> resultMap = new HashMap<>();
        resultMap.put("list", list);
        resultMap.put("program", program);
        rt.setList(List.of(resultMap));

		return rt;
	}

	/**
	 * 메서드 설명	: 메뉴 ID로 조회
	 * @Method Name : selectMenuOne
	 * @date   		: 2025. 11. 14.
	 * @author   	: kriverds
	 * @version		: 1.0
	 * ----------------------------------------
	 * @notify
	 *
	 */
	public ResponseTemplate searchMenuOne(Map<String, Object> params) {
        ResponseTemplate rt = new ResponseTemplate();
        List<Menu> list = menuMapper.selectMenu(params);
        Menu menu;
        if(list == null || list.isEmpty()) {
            menu = new Menu();
        } else {
            menu = list.getFirst();
        }
        rt.setList(List.of(menu));
        return rt;
	}

	/**
	 * 메서드 설명	: 권한그룹 저장
	 * @Method Name : saveAuthGroupMenuList
	 * @date   		: 2025. 11. 14.
	 * @author   	: kriverds
	 * @version		: 1.0
	 * ----------------------------------------
	 * @notify
	 *
	 */
	public ResponseTemplate saveAuthGroupMenuList(List<AuthGroupMap> authList){
        ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();
		authList.forEach(a -> {
			if("N".equals(a.getUseYn())){
				menuMapper.deleteAuthGroupMap(a);
			} else {
				menuMapper.mergeAuthGroupMap(a, userCd);
			}
		});
        return rt;
	}

	public List<Long> searchMenuIdList(Map<String, Object> params) {
		return menuMapper.selectMenuId(params);
	}
	public void saveAuthGroupMap(AuthGroupMap authGroupMap) {
        String userCd = sessionUtils.getUserCd();
		menuMapper.mergeAuthGroupMap(authGroupMap, userCd);
	}

    public ResponseTemplate removeAuthGroupMap(AuthGroupMap authGroupMap) {
        ResponseTemplate rt = new ResponseTemplate();
        menuMapper.deleteAuthGroupMap(authGroupMap);
        return rt;
    }

}
