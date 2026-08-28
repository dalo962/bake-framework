package com.soluvis.bake.api.cme.common.vo;

import lombok.Data;
import org.apache.ibatis.type.Alias;

import java.time.LocalDateTime;

@Data
@Alias("Obj")
public class Obj {
	private Long dbid;
    private Long typeId;
    private String typeName;
    private String name;
    private LocalDateTime created;
    private LocalDateTime updated;
    private LocalDateTime deleted;
}
