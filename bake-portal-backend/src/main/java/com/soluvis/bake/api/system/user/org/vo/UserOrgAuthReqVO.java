package com.soluvis.bake.api.system.user.org.vo;

import com.soluvis.bake.api.system.org.user.vo.OrgUser;
import lombok.Data;

import java.util.List;

@Data
public class UserOrgAuthReqVO {
    private Long id;
    private Long companyId;
	private List<UserOrgAuth> userOrgAuthList;
}
