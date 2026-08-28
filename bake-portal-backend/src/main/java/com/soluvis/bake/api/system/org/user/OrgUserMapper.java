package com.soluvis.bake.api.system.org.user;

import com.soluvis.bake.api.system.org.user.vo.OrgUser;
import com.soluvis.bake.api.system.org.user.vo.OrgUserSearchRequest;
import com.soluvis.bake.api.system.org.vo.Org;
import com.soluvis.bake.api.system.user.User;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Map;

@Mapper
public interface OrgUserMapper {
    List<OrgUser> selectOrgUser(OrgUserSearchRequest params);
    int updateOrgUser(OrgUser orgUser, String userCd);
    int deleteOrgUser(OrgUser orgUser, String userCd);
}
