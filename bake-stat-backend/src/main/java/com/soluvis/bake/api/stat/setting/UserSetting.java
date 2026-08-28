package com.soluvis.bake.api.stat.setting;

import com.soluvis.bake.core.common.vo.BaseVO;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.apache.ibatis.type.Alias;

@Data
@EqualsAndHashCode(callSuper = true)
@Alias("UserSetting")
public class UserSetting extends BaseVO {
	private long userId;
    private Long codeDbid;
	private String groupCode;
    private String name;
    private String value;
    private Long sort;
}
