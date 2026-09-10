package com.soluvis.bake.api.skillmanagement.common.vo;

import com.soluvis.bake.core.common.vo.BaseVO;
import lombok.Data;
import org.apache.ibatis.type.Alias;

@Data
@Alias("SMUser")
public class SMUser extends BaseVO {
    private Long id;
    private Long personId;
    private String userCd;
    private String userNm;
    private String pathName;
    private String defaultCartId;
    private String defaultCartName;
    private String applyCartId;
    private String applyCartName;
}
