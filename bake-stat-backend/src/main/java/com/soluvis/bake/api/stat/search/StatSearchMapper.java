package com.soluvis.bake.api.stat.search;

import com.soluvis.bake.api.stat.search.vo.*;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface StatSearchMapper {
    List<Skill> selectSkill(SkillSearchRequest params);
    List<UserSkill> selectUserSkill(SkillSearchRequest params);
    List<SkillOrg> selectSkillOrg(SkillOrgSearchRequest params);

    List<Tenant> selectTenantList();
}
