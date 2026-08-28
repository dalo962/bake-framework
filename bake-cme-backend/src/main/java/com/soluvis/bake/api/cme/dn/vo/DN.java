package com.soluvis.bake.api.cme.dn.vo;

import com.soluvis.bake.core.common.vo.BaseSimpleVO;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.apache.ibatis.type.Alias;

@Data
@EqualsAndHashCode(callSuper=false)
@Alias("DN")
public class DN extends BaseSimpleVO {
	private Long dbid;
    private String number;
    private Long dnTypeId;
    private Long tenantId;
    private Long switchId;
    private String alias;
    private String register;
    private String state;
}
