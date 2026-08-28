package com.soluvis.bake.api.stat.realtime.vo;

import lombok.Data;
import org.apache.ibatis.type.Alias;

@Data
@Alias("CSkill")
public class CSkill {
	private String acd;
    private String split;
    private String classGubun;
    private Long inqueue;
    private Long inring;
    private Long oldestcall;
    private Long busyDisconnect;
    private Long anstime;
    private Long onacd;
    private Long onauxout;
    private Long onacwout;
    private Long othercalls;
    private Long available;
    private Long staffed;
    private Long onauxin;
    private Long onacwin;
    private Long callsoffered;
    private Long acdcalls;
    private Long abncalls;
    private Long acdcalls1;
    private Long acdcalls2;
    private Long acdcalls3;
    private Long acdcalls4;
    private Long acdtime;
    private Long acwtime;
    private Long abncalls1;
    private Long abntime;
    private String creationDate;
}
