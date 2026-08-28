package com.soluvis.bake.api.cme.agentlogin.vo;

import com.soluvis.bake.core.common.vo.BaseSimpleVO;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.apache.ibatis.type.Alias;

@Data
@EqualsAndHashCode(callSuper=false)
@Alias("AgentLogin")
public class AgentLogin extends BaseSimpleVO {
	private Long dbid;
    private String code;
    private Long tenantId;
    private Long switchId;
    private String alias;
    private String state;
}
