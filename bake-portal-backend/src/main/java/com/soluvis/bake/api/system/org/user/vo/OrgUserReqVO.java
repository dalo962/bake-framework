package com.soluvis.bake.api.system.org.user.vo;

import com.soluvis.bake.api.system.org.vo.Org;
import com.soluvis.bake.api.system.user.User;
import lombok.Data;

import java.util.List;

@Data
public class OrgUserReqVO {
    private Long id;
	private List<OrgUser> orgUserList;
}
