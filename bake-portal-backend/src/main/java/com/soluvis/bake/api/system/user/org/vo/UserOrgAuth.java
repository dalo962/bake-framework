package com.soluvis.bake.api.system.user.org.vo;

import com.soluvis.bake.core.common.vo.BaseVO;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.apache.ibatis.type.Alias;

@Data
@EqualsAndHashCode(callSuper=false)
@Alias("UserOrgAuth")
public class UserOrgAuth extends BaseVO {
	private Long userId;
    private Long companyId;
    private Long orgId;
    private String pathName;
}
