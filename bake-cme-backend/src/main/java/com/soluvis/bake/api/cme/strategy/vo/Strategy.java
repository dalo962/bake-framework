package com.soluvis.bake.api.cme.strategy.vo;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.soluvis.bake.core.common.vo.BaseSimpleVO;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.apache.ibatis.type.Alias;

import java.time.OffsetDateTime;
import java.util.List;

@Data
@EqualsAndHashCode(callSuper=false)
@Alias("Strategy")
public class Strategy extends BaseSimpleVO {
    private Long dbid;
    private Long tenantId;
	private String id;
    private String name;
    private Long strategyTypeId;
    private String description;
    private String organizationId;
    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd'T'HH:mm:ss.SSSX")
    private OffsetDateTime createdAt;
    private List<String> dnisList;
}
