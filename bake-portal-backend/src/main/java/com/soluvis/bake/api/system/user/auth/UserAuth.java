package com.soluvis.bake.api.system.user.auth;

import com.soluvis.bake.core.common.vo.BaseVO;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.apache.ibatis.type.Alias;

@Data
@EqualsAndHashCode(callSuper=false)
@Alias("UserAuth")
public class UserAuth extends BaseVO {
	private Long userId;
    private Long applicationId;
    private Long authId;
}
