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
}
