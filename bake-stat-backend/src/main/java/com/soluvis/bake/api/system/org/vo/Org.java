package com.soluvis.bake.api.system.org.vo;

import com.soluvis.bake.core.common.vo.BaseVO;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.apache.ibatis.type.Alias;

import java.util.ArrayList;
import java.util.List;

@EqualsAndHashCode(callSuper = true)
@Data
@Alias("Org")
public class Org extends BaseVO {
	private Long id;
    private String name;
	private String orgCode;
	private String orgName;
	private Long parentId;
	private Long sort;
	private Long orgLevel;
    private String[] pathCode;
    private Long[] pathId;
    private String pathName;
    private String divCode;

    private Boolean open = false;
    private List<Org> children = new ArrayList<>();
    public void addChildren(Org org) {
        children.add(org);
    }
}
