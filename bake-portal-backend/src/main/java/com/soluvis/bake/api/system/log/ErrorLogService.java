package com.soluvis.bake.api.system.log;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.security.SessionUser;
import com.soluvis.bake.core.util.SessionUtils;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.StringUtils;
import org.apache.commons.lang3.exception.ExceptionUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.slf4j.MDC;
import org.springframework.stereotype.Service;

import java.net.InetAddress;
import java.net.UnknownHostException;
import java.time.LocalDateTime;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ErrorLogService {

	private static final Logger logger = LoggerFactory.getLogger(ErrorLogService.class);

	private final ErrorLogMapper errorLogMapper;
	private final SessionUtils sessionUtils;

	public ResponseTemplate searchErrorLogList(Map<String,Object> params) {
        ResponseTemplate rt = new ResponseTemplate();
		String startDate = (String)params.getOrDefault("startDate", "");
		String endDate = (String)params.getOrDefault("endDate", "");
        List<ErrorLog> list = errorLogMapper.selectErrorLog(startDate, endDate);

        String filter = (String)params.getOrDefault("filter", "");
        if(StringUtils.isNotEmpty(filter)) {
        	list = filter(list, filter);
        }
        rt.setList(list);

        return rt;
    }

	public void saveErrorLog(HttpServletRequest request, Exception ex) {
		errorLogMapper.insertErrorLog(getErrorLog(request,ex));
	}

	public ResponseTemplate removeErrorLog(List<ErrorLog> list) {
        ResponseTemplate rt = new ResponseTemplate();
		list.forEach(n -> errorLogMapper.deleteErrorLog(n.getId()));
        return rt;
	}

	public ResponseTemplate removeAllErrorLog() {
        ResponseTemplate rt = new ResponseTemplate();
		errorLogMapper.deleteAllErrorLog();
        return rt;
	}

	private List<ErrorLog> filter(List<ErrorLog> list, String filter) {
	    String keyword = filter.toLowerCase();

	    return list.stream()
	        .filter(item ->
	            (item.getPhase() != null && item.getPhase().toLowerCase().contains(keyword)) ||
	            (item.getSystem() != null && item.getSystem().toLowerCase().contains(keyword)) ||
	            (item.getLoggerName() != null && item.getLoggerName().toLowerCase().contains(keyword)) ||
	            (item.getServerName() != null && item.getServerName().toLowerCase().contains(keyword)) ||
	            (item.getHostName() != null && item.getHostName().toLowerCase().contains(keyword)) ||
	            (item.getPath() != null && item.getPath().toLowerCase().contains(keyword)) ||
	            (item.getMessage() != null && item.getMessage().toLowerCase().contains(keyword))
	        ).toList();
	}

	private ErrorLog getErrorLog(HttpServletRequest request, Exception ex) {
		ErrorLog errorLog = new ErrorLog();

        String tid = MDC.get("tid");
        if(StringUtils.isNotEmpty(tid)) {
		    errorLog.setId(tid);
        } else {
            errorLog.setId(UUID.randomUUID().toString());
        }

		StackTraceElement[] stack = ex.getStackTrace();
		String className = stack[0].getClassName();

		String phase = "";
		if(className.contains("Controller")) {
			phase = "CONTROLLER";
		} else if(className.contains("Service")) {
			phase = "SERVICE";
		} else if(className.contains("Mapper")) {
			phase = "MAPPER";
		} else {
			phase = className;
		}
		errorLog.setPhase(phase);
		errorLog.setLoggerName(className);

		try {
	        InetAddress addr = InetAddress.getLocalHost();
	        errorLog.setServerName(addr.getHostName());
	        errorLog.setHostName(addr.getHostAddress());
	    } catch (UnknownHostException e) {
	        errorLog.setServerName("unknown");
	        errorLog.setHostName("unknown");
	    }

		errorLog.setPath(request.getRequestURI());
	    errorLog.setMessage(ex.getMessage());
	    errorLog.setTrace(ExceptionUtils.getStackTrace(ex));
	    errorLog.setErrorDatetime(LocalDateTime.now());
	    errorLog.setAlertYn("N");

        try {
        	Map<String, String> headers = Collections.list(request.getHeaderNames())
    	            .stream()
    	            .collect(Collectors.toMap(h -> h, request::getHeader));
			errorLog.setHeaderMap(new ObjectMapper().writeValueAsString(headers));
		} catch (JsonProcessingException e) {
			errorLog.setHeaderMap("");
		}

        try {
        	Map<String, String[]> params = request.getParameterMap();
			errorLog.setParameterMap(new ObjectMapper().writeValueAsString(params));
		} catch (JsonProcessingException e) {
			errorLog.setParameterMap("");
		}

        SessionUser sessionUser = sessionUtils.getCurrentUser();
        if (sessionUser != null) {
            errorLog.setUserInfo(sessionUser.toString());
        } else {
            errorLog.setUserInfo("anonymous");
        }
//        logger.info("{}",errorLog);
        return errorLog;
	}
}
