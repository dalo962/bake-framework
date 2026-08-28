package com.soluvis.bake.api.system.auth.vo;

import com.soluvis.bake.core.common.vo.BaseVO;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.apache.ibatis.type.Alias;

@Data
@EqualsAndHashCode(callSuper=false)
@Alias("Auth")
public class Auth extends BaseVO {
    private Long id;
    private Long applicationId;
    private String name;
    private String alias;
    private Long sort;
    private String state;
}