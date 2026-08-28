package com.soluvis.bake.api.system.user.application.vo;

import com.soluvis.bake.core.common.vo.BaseVO;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.apache.ibatis.type.Alias;

@Data
@EqualsAndHashCode(callSuper=false)
@Alias("UserApplication")
public class UserApplication extends BaseVO {
    private Long userId;
    private Long applicationId;
    private Long authId;
    private Long sort;
}
