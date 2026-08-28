package com.soluvis.bake.api.cme.strategy.vo;

import com.soluvis.bake.api.cme.dn.vo.DN;
import lombok.Data;

import java.util.List;

@Data
public class DNToStrategyRequest {
	private List<DN> dnList;
    private Long strategyId;
}
