package com.soluvis.bake.api.stat.search;

import com.soluvis.bake.api.stat.search.vo.*;
import com.soluvis.bake.api.system.org.vo.Org;
import com.soluvis.bake.api.system.org.vo.OrgSearchRequest;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.SessionUtils;
import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.StringUtils;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class StatSearchService {

	private final StatSearchMapper statSearchMapper;
	private final SessionUtils sessionUtils;

	public ResponseTemplate searchSkill(SkillSearchRequest params) {
        ResponseTemplate rt = new ResponseTemplate();

        List<Skill> list = statSearchMapper.selectSkill(params);
        rt.setList(list);

        return rt;
    }
    public ResponseTemplate searchUserSkill(SkillSearchRequest params) {
        ResponseTemplate rt = new ResponseTemplate();

        List<UserSkill> list = statSearchMapper.selectUserSkill(params);
        rt.setList(list);

        return rt;
    }
    public ResponseTemplate searchSkillOrg(SkillOrgSearchRequest params) {
        ResponseTemplate rt = new ResponseTemplate();

        List<SkillOrg>  orgList = statSearchMapper.selectSkillOrg(params);
        List<SkillOrg> hierarchyList = new ArrayList<>();

        for (SkillOrg org : orgList) {
            org.setOpen(true);

            SkillOrg parent = getParent(hierarchyList, org);
            if (parent == null) {
                hierarchyList.add(org);
            } else {
                parent.addChildren(org);
            }
        }
        rt.setList(hierarchyList);
        return rt;
    }
    private SkillOrg getParent(List<SkillOrg> orgs, SkillOrg org) {
        SkillOrg parent = orgs.stream().filter(m -> m.getDbid().equals(org.getParentId())).findAny().orElse(null);

        if (parent == null) {
            for (SkillOrg _org : orgs) {
                parent = getParent(_org.getChildren(), org);

                if (parent != null) {
					break;
				}
            }
        }

        return parent;
    }
    public ResponseTemplate searchTenantList(){
        ResponseTemplate rt = new ResponseTemplate();
        List<Tenant> search = statSearchMapper.selectTenantList();
        rt.setList(search);
        return rt;
	}
}
