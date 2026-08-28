package com.soluvis.bake.api.system.menu.vo;

import com.soluvis.bake.api.system.program.Program;
import com.soluvis.bake.core.common.vo.BaseVO;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.apache.ibatis.type.Alias;

import java.util.ArrayList;
import java.util.List;

@EqualsAndHashCode(callSuper = true)
@Data
@Alias("Menu")
public class Menu extends BaseVO {

	public Menu() {}

	private Long menuId;
    private Long applicationId;
	private String menuNm;
	private String name;
	private Long parentId;
	private Long menuLevel;
	private Long sort;
	private String progCd;
    private String popup;
	private Boolean open = false;
	private List<Menu> children = new ArrayList<>();
	private Program program;

	public Long getId() {
		return menuId;
	}

	public void addChildren(Menu menu) {
        children.add(menu);
    }

    public Menu(Menu other) {
        this.menuId = other.menuId;
        this.applicationId = other.applicationId;
        this.menuNm = other.menuNm;
        this.name = other.name;
        this.parentId = other.parentId;
        this.menuLevel = other.menuLevel;
        this.sort = other.sort;
        this.progCd = other.progCd;
        this.popup = other.popup;
        this.open = other.open;
        this.children = new ArrayList<>();
        this.program = new Program(other.getProgram());
    }
}
