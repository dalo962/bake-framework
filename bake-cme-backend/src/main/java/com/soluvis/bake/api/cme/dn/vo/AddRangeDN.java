package com.soluvis.bake.api.cme.dn.vo;

import com.soluvis.bake.core.util.CommonEx;
import lombok.Data;
import org.apache.commons.lang3.StringUtils;

@Data
public class AddRangeDN {
	private String prefix;
    private String suffix;
    private String start;
    private int count;
    private int increment;
    private long tenantId;
    private long switchId;
    private long dnTypeId;

    public boolean validate() {
        if (StringUtils.isEmpty(start) || count < 1 || increment < 1
                || tenantId < 1 || switchId < 1 || dnTypeId < 1) {
            return false;
        } else if(StringUtils.isNotEmpty(start)) {
            try {
                Integer.parseInt(start);
            } catch (Exception e) {
                CommonEx.ex(e);
                return false;
            }
        }
        return true;
    }
}
