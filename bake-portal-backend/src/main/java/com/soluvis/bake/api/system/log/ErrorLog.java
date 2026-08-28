package com.soluvis.bake.api.system.log;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.soluvis.bake.core.common.vo.BaseVO;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.apache.ibatis.type.Alias;

import java.time.LocalDateTime;

@Data
@EqualsAndHashCode(callSuper=false)
@Alias("ErrorLog")
public class ErrorLog extends BaseVO {
	private String id;
	private String phase;
	private String system = "bake-portal-backend";
	private String loggerName;
	private String serverName;
	private String hostName;
	private String path;
	private String message;
	private String trace;
	@JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd HH:mm:ss")
	private LocalDateTime errorDatetime;
	private String alertYn = "N";
	private String headerMap;
	private String parameterMap;
	private String userInfo;
}
