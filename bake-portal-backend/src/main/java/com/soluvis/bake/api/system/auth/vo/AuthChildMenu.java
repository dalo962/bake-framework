package com.soluvis.bake.api.system.auth.vo;

import com.soluvis.bake.core.common.vo.BaseVO;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.apache.ibatis.type.Alias;

@Data
@EqualsAndHashCode(callSuper=false)
@Alias("AuthChildMenu")
public class AuthChildMenu extends BaseVO {
    private String childName;
    private String parentName;
}