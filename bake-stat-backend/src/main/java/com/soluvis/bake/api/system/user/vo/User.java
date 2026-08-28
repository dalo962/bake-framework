package com.soluvis.bake.api.system.user.vo;

import com.soluvis.bake.core.common.vo.BaseVO;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.apache.ibatis.type.Alias;

@Data
@EqualsAndHashCode(callSuper=false)
@Alias("User")
public class User extends BaseVO {
    private Long id;
	private String userCd;
	private String userNm;
	private String userPs;
	private String email;
	private String hpNo;
	private String state;

    private Long orgId;
    private String pathName;
    private String pathId;
    private String divCode;

    private Long personId;
}
