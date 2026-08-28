package com.soluvis.bake.api.system.org;

import com.soluvis.bake.api.system.org.vo.Org;
import com.soluvis.bake.api.system.org.vo.OrgSearchRequest;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Map;

@Mapper
public interface OrgMapper {
	List<Org> selectOrg(OrgSearchRequest params);
    int insertOrg(Org org, String userCd);
    int updateOrg(Org org, String userCd);
	int deleteOrg(Org org, String userCd);
}
