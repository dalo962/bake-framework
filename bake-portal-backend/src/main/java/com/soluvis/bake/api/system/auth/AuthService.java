package com.soluvis.bake.api.system.auth;

import com.soluvis.bake.api.system.auth.vo.Auth;
import com.soluvis.bake.api.system.auth.vo.AuthChildMenu;
import com.soluvis.bake.api.system.menu.MenuService;
import com.soluvis.bake.api.system.menu.vo.AuthGroupMap;
import com.soluvis.bake.api.system.menu.vo.Menu;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.SessionUtils;
import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.StringUtils;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;

@Service
@RequiredArgsConstructor
public class AuthService {

	private final AuthMapper authMapper;
    private final MenuService menuService;
	private final SessionUtils sessionUtils;
    
    public ResponseTemplate searchAuthList(Auth params, String filter){
        ResponseTemplate rt = new ResponseTemplate();

        List<Auth> search = authMapper.selectAuthList(params);

        if(StringUtils.isNotEmpty(filter)){
            rt.setList(filter(search, filter));
        } else {
            rt.setList(search);
        }
        return rt;
	}
    public ResponseTemplate searchAuth(Auth params){
        ResponseTemplate rt = new ResponseTemplate();
        Auth search = authMapper.selectAuthById(params);

        rt.setList(List.of(search));
        return rt;
	}
    private List<Auth> filter(List<Auth> list, String filter) {
	    String keyword = filter.toLowerCase();

	    return list.stream()
	        .filter(item ->
	            (item.getName() != null && item.getName().toLowerCase().contains(keyword)) ||
	            (item.getAlias() != null && item.getAlias().toLowerCase().contains(keyword))
	        ).toList();
	}

    @Transactional
	public ResponseTemplate addAuth(Auth params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        Auth search = authMapper.selectAuthByNumber(params);

        if(search == null){
            int executeCnt = authMapper.insertAuth(params, userCd);
            rt.setExecuteCnt(executeCnt);
            rt.setList(List.of(params));
        } else {
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("duplicated");
            rt.setResponseMessage("이미 이름이 존재하는 권한입니다.");
            rt.setDetailMsg("name:"+params.getName());
        }
		return rt;
	}

    @Transactional
    public ResponseTemplate updateAuth(Auth params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        Auth search = authMapper.selectAuthByNumber(params);

        if(search != null && !Objects.equals(search.getId(), params.getId())){
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("duplicated");
            rt.setResponseMessage("이미 이름이 존재하는 권한입니다.");
            rt.setDetailMsg("id:"+search.getId()+" name:"+params.getName());
            return rt;
        }

        int executeCnt = authMapper.updateAuth(params, userCd);
        rt.setExecuteCnt(executeCnt);

        if(executeCnt < 1){
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("empty");
            rt.setResponseMessage("해당되는 Auth가 없습니다.");
            rt.setDetailMsg("name:"+params.getName());
        }
		return rt;
	}

    /**
     * 1. Auth 삭제
     * 2. AuthGroupMap 삭제
     */
    @Transactional
    public ResponseTemplate removeAuth(List<Auth> params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        int executeCnt = 0;
        for (Auth auth : params) {
            executeCnt += authMapper.deleteAuth(auth, userCd);
            AuthGroupMap authGroupMap = new AuthGroupMap();
            authGroupMap.setAuthId(auth.getId());
            menuService.removeAuthGroupMap(authGroupMap);
        }
        //## user의 권한도 다 없애기
        rt.setExecuteCnt(executeCnt);

        if(params.size() != executeCnt) {
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("some");
            rt.setResponseMessage("일부를 제외하고 삭제가 완료되었습니다.");
            rt.setDetailMsg("요청:"+params.size()+" 실행:"+executeCnt);
        }

		return rt;
	}

    public ResponseTemplate searchChildMenu(long authId) {
        ResponseTemplate rt = new ResponseTemplate();
        Auth auth = new Auth();
        auth.setId(authId);
        List<AuthChildMenu> search = authMapper.selectChildMenu(auth);
        rt.setList(search);
        return rt;
    }

    public ResponseTemplate searchApplicationAuth(long applicationId) {
        ResponseTemplate rt = new ResponseTemplate();
        List<Auth> search = authMapper.selectApplicationAuth(applicationId);
        rt.setList(search);
        return rt;
    }
}