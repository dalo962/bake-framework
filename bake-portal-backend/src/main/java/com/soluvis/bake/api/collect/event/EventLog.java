package com.soluvis.bake.api.collect.event;

import lombok.Data;
import org.apache.ibatis.type.Alias;

import java.time.LocalDateTime;

@Data
@Alias("EventLog")
public class EventLog {
	private Long id;
    private Long userId;
    private String eventType;
    private Long menuId;
    private String url;
    private String ip;
    private LocalDateTime createdAt;
}