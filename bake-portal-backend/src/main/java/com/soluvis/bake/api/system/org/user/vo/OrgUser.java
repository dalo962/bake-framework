package com.soluvis.bake.api.system.org.user.vo;

import com.soluvis.bake.core.common.vo.BaseVO;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.apache.ibatis.type.Alias;

@EqualsAndHashCode(callSuper = true)
@Data
@Alias("OrgUser")
public class OrgUser extends BaseVO {
    private Long orgId;
    private String pathName;
	private Long userId;
	private String userCd;
	private String userNm;
}
