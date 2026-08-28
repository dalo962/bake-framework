package com.soluvis.bake.api.viewflow.ivr.vo;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.apache.ibatis.type.Alias;

import java.time.LocalDateTime;
import java.time.OffsetDateTime;
import java.util.List;
import java.util.Map;

@Data
@Alias("IVRStrategy")
@EqualsAndHashCode(of = {"id", "name", "description"}, callSuper=false)
public class IvrStrategy {
    private Long dbid;
	private String id;
    private String name;
    private String description;
    private String organizationId;
    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd'T'HH:mm:ss.SSSX")
    private OffsetDateTime createdAt;
    private List<Map<String,Object>> dnisList;
}
