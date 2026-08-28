package com.soluvis.bake.api.system.program;

import com.soluvis.bake.core.common.vo.BaseVO;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.apache.ibatis.type.Alias;

@Data
@EqualsAndHashCode(callSuper=false)
@Alias(value = "Program")
public class Program extends BaseVO {

	public Program() {}

    private Long applicationId;
	private String progCd;
	private String progNm;
	private String progPh;
	private String schAh = "N";
	private String savAh = "N";
	private String exlAh = "N";
	private String delAh = "N";
	private String fn1Ah = "N";
	private String fn2Ah = "N";
	private String fn3Ah = "N";
	private String fn4Ah = "N";
	private String fn5Ah = "N";
	private String remark;

    public Program(Program other) {
        if (other != null) {
            this.applicationId = other.applicationId;
            this.progCd = other.progCd;
            this.progNm = other.progNm;
            this.progPh = other.progPh;
            this.schAh = other.schAh;
            this.savAh = other.savAh;
            this.exlAh = other.exlAh;
            this.delAh = other.delAh;
            this.fn1Ah = other.fn1Ah;
            this.fn2Ah = other.fn2Ah;
            this.fn3Ah = other.fn3Ah;
            this.fn4Ah = other.fn4Ah;
            this.fn5Ah = other.fn5Ah;
            this.remark = other.remark;
        }
    }
}
