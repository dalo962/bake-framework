package com.soluvis.bake.api.system.org;

import com.soluvis.bake.api.system.org.vo.Org;
import com.soluvis.bake.api.system.org.vo.OrgReqVO;
import com.soluvis.bake.api.system.org.vo.OrgSearchRequest;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.security.SessionUser;
import com.soluvis.bake.core.util.SessionUtils;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class OrgService {

	private static final Logger logger = LoggerFactory.getLogger(OrgService.class);

	private final OrgMapper orgMapper;
	private final SessionUtils sessionUtils;

    /**
     * 권한 있는 조직 조회
     */
    public ResponseTemplate searchAuthorizedOrgList() {
        ResponseTemplate rt = new ResponseTemplate();
        SessionUser sessionUser = sessionUtils.getCurrentUser();

        OrgSearchRequest searchRequest = new OrgSearchRequest();
        searchRequest.setOrgAuthList(sessionUser.getOrgAuthList());

        List<Org> orgList = orgMapper.selectOrg(searchRequest);

        rt.setList(orgList);

        return rt;
    }

    public ResponseTemplate searchOrgList(OrgSearchRequest params) {
        ResponseTemplate rt = new ResponseTemplate();

        List<Org>  orgList = orgMapper.selectOrg(params);
        List<Org> hierarchyList = new ArrayList<>();

        for (Org org : orgList) {
            org.setOpen(true);

            Org parent = getParent(hierarchyList, org);
            if (parent == null) {
                hierarchyList.add(org);
            } else {
                parent.addChildren(org);
            }
        }
        rt.setList(hierarchyList);
        return rt;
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
	private Org getParent(List<Org> orgs, Org org) {
        Org parent = orgs.stream().filter(m -> m.getId().equals(org.getParentId())).findAny().orElse(null);

        if (parent == null) {
            for (Org _org : orgs) {
                parent = getParent(_org.getChildren(), org);

                if (parent != null) {
					break;
				}
            }
        }

        return parent;
    }

	/**
	 * 메서드 설명	: 메뉴 저장 / 삭제
	 * @Method Name : saveOrg
	 * @date   		: 2025. 11. 14.
	 * @author   	: kriverds
	 * @version		: 1.0
	 * ----------------------------------------
	 * @notify
	 *
	 */
	@Transactional
    public ResponseTemplate saveOrgList(OrgReqVO orgVO) {
        ResponseTemplate rt = new ResponseTemplate();
		saveOrgList(orgVO.getList());
		removeOrgList(orgVO.getDeletedList());
        return rt;
    }

	/**
	 * 메서드 설명	: 메뉴 트리 저장
	 * @Method Name : saveOrg
	 * @date   		: 2025. 11. 14.
	 * @author   	: kriverds
	 * @version		: 1.0
	 * ----------------------------------------
	 * @notify
	 *
	 */
	private void saveOrgList(List<Org> orgs) {
		String userCd = sessionUtils.getUserCd();
        logger.info("{}", orgs);
		if(!orgs.isEmpty()) {
			orgs.forEach(m -> {
                if(m.getCreated()) {
                    orgMapper.insertOrg(m, userCd);
                } else if(m.getModified()) {
                    orgMapper.updateOrg(m, userCd);
                }
			});

	        orgs.stream().filter(org -> !org.getChildren().isEmpty()).forEach(org -> {
	            org.getChildren().forEach(mc -> mc.setParentId(org.getId()));
	            saveOrgList(org.getChildren());
	        });
		}
    }

	/**
	 * 메서드 설명	: 메뉴 트리 삭제
	 * @Method Name : deleteOrg
	 * @date   		: 2025. 11. 14.
	 * @author   	: kriverds
	 * @version		: 1.0
	 * ----------------------------------------
	 * @notify
	 *
	 */
	private void removeOrgList(List<Org> orgs) {
        String userCd = sessionUtils.getUserCd();
    	if(!orgs.isEmpty()){
    		orgs.forEach(n -> orgMapper.deleteOrg(n, userCd));
            orgs.stream().filter(org -> !org.getChildren().isEmpty()).forEach(org -> removeOrgList(org.getChildren()));
    	}
    }

	/**
	 * 메서드 설명	: 메뉴 수정
	 * @Method Name : updateOrg
	 * @date   		: 2025. 11. 14.
	 * @author   	: kriverds
	 * @version		: 1.0
	 * ----------------------------------------
	 * @notify
	 *
	 */
    @Transactional
    public ResponseTemplate updateOrgDetail(long id, Org org) {
        ResponseTemplate rt = new ResponseTemplate();
        return rt;
    }

	/**
	 * 메서드 설명	: 메뉴 ID로 조회
	 * @Method Name : selectOrgOne
	 * @date   		: 2025. 11. 14.
	 * @author   	: kriverds
	 * @version		: 1.0
	 * ----------------------------------------
	 * @notify
	 *
	 */
	public ResponseTemplate searchOrgOne(OrgSearchRequest params) {
        ResponseTemplate rt = new ResponseTemplate();

        List<Org> list = orgMapper.selectOrg(params);
        Org org;
        if(list == null || list.isEmpty()) {
            org = new Org();
        } else {
            org = list.getFirst();
        }
        rt.setList(List.of(org));
        return rt;
	}
}
