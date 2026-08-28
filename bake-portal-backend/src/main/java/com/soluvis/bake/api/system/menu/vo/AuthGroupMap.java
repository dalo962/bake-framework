package com.soluvis.bake.api.system.menu.vo;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.soluvis.bake.api.system.program.Program;
import lombok.Data;
import org.apache.ibatis.type.Alias;

@Data
@Alias("AuthGroupMap")
@JsonIgnoreProperties(ignoreUnknown = true)
public class AuthGroupMap {
    private Long authId;
	private String grpAuthCd;
    private String grpAuthNm;
    private Long menuId;
    private String menuNm;
	private String schAh;
	private String savAh;
	private String exlAh;
	private String delAh;
	private String fn1Ah;
	private String fn2Ah;
	private String fn3Ah;
	private String fn4Ah;
	private String fn5Ah;
    private String useYn;

	public String negative(String originValue, String newValue) {
        if (originValue != null && originValue.equals("Y")) {
			return newValue;
		}

        return "N";
    }

	public void updateAuthorization(Program program) {
        this.schAh = negative(this.schAh, program.getSchAh());
        this.savAh = negative(this.savAh, program.getSavAh());
        this.exlAh = negative(this.exlAh, program.getExlAh());
        this.delAh = negative(this.delAh, program.getDelAh());
        this.fn1Ah = negative(this.fn1Ah, program.getFn1Ah());
        this.fn2Ah = negative(this.fn2Ah, program.getFn2Ah());
        this.fn3Ah = negative(this.fn3Ah, program.getFn3Ah());
        this.fn4Ah = negative(this.fn4Ah, program.getFn4Ah());
        this.fn5Ah = negative(this.fn5Ah, program.getFn5Ah());
    }
}
