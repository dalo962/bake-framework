package com.soluvis.bake.api.stat.search.vo;

import com.soluvis.bake.core.common.vo.BaseSimpleVO;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.apache.ibatis.type.Alias;

import java.util.ArrayList;
import java.util.List;

@Data
@EqualsAndHashCode(callSuper=false)
@Alias("SkillOrg")
public class SkillOrg extends BaseSimpleVO {
	private Long dbid;
	private String name;
	private Long parentId;
	private Long sort;
	private Long orgLevel;
    private String pathName;

    private Boolean open = false;
    private List<SkillOrg> children = new ArrayList<>();
    public void addChildren(SkillOrg org) {
        children.add(org);
    }
}
