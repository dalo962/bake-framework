package com.soluvis.bake.api.system.application;

import com.soluvis.bake.core.common.vo.BaseVO;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.apache.ibatis.type.Alias;

@Data
@EqualsAndHashCode(callSuper = true)
@Alias("Application")
public class Application extends BaseVO {
	private Long id;
    private String name;
    private String display;
    private String description;
    private String tooltip;
    private String url;
    private String icon;
    private String color;
    private Long sort;
    private String state;
}