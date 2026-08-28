package com.soluvis.bake.api.system.commoncode;

import com.soluvis.bake.core.common.vo.BaseVO;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.apache.ibatis.type.Alias;

@Data
@EqualsAndHashCode(callSuper=false)
@Alias("CommonCode")
public class CommonCode extends BaseVO {
	private String groupCd;
	private String groupNm;
	private String code;
	private String name;
	private Long sort;
	private String data1;
	private String data2;
	private String data3;
	private String data4;
	private String data5;
	private String remark;
	private String useYn;
}
