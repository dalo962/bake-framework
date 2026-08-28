package com.soluvis.bake.api.cme.dngroup.vo;

import com.soluvis.bake.api.cme.dn.vo.DN;
import lombok.Data;

import java.util.List;

@Data
public class DNToDNGroupRequest {
	private List<DN> dnList;
    private Long dnGroupId;
}
