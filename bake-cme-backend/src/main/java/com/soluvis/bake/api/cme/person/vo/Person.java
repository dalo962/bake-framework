package com.soluvis.bake.api.cme.person.vo;

import com.soluvis.bake.core.common.vo.BaseSimpleVO;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.apache.ibatis.type.Alias;

@Data
@EqualsAndHashCode(callSuper=false)
@Alias("Person")
public class Person extends BaseSimpleVO {
	private Long dbid;
    private Long tenantId;
    private String name;
    private String first;
    private String last;
    private String employeeId;
    private String alias;
    private String state;
}
