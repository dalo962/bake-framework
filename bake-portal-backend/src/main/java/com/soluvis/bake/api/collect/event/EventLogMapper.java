package com.soluvis.bake.api.collect.event;

import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface EventLogMapper {
    int insertEventLog(EventLog eventLog);
}