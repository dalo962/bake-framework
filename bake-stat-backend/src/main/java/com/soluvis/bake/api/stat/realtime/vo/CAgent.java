package com.soluvis.bake.api.stat.realtime.vo;

import lombok.Data;
import org.apache.ibatis.type.Alias;

@Data
@Alias("CAgent")
public class CAgent {
	private String acd;
    private String logid;
    private String vdn;
    private String extension;
    private String classGubun;
    private Long auxreason;
    private String workmode;
    private String direction;
    private String workskill;
    private Long agtime;
    private Long acdcalls;
    private Long daAcdcalls;
    private Long acwoutoffcalls;
    private Long auxoutoffcalls;
    private Long acwoutcalls;
    private Long auxoutcalls;
    private Long acdtime;
    private Long iAcdtime;
    private Long iDaAcdtime;
    private Long acwtime;
    private Long iAcwtime;
    private Long iDaAcwtime;
    private Long acwoutofftime;
    private Long auxdialtime;
    private Long auxoutofftime;
    private Long acwouttime;
    private Long auxouttime;
    private Long tiAvailtime;
    private Long tiStafftime;
    private Long tiAuxtime0;
    private Long tiAuxtime1;
    private Long tiAuxtime2;
    private Long tiAuxtime3;
    private Long tiAuxtime4;
    private Long tiAuxtime5;
    private Long tiAuxtime6;
    private Long tiAuxtime7;
    private Long tiAuxtime8;
    private Long tiAuxtime9;
    private String creationDate;
}
