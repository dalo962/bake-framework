package com.soluvis.bake.app.config;

import com.soluvis.bake.core.common.DsException;
import com.soluvis.bake.core.util.ResponseUtil;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseBody;

import com.soluvis.bake.api.system.log.ErrorLogService;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.CommonEx;

import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;

@ControllerAdvice("com.soluvis.bake.api")
@RequiredArgsConstructor
public class RestExceptionHandler {
	
	private final ErrorLogService errorLogService;

	@ExceptionHandler(Exception.class)
    @ResponseBody
    public ResponseEntity<ResponseTemplate> handleException(HttpServletRequest request, Exception ex) {
        if(ex instanceof DsException dex) {
            return ResponseUtil.response(dex.getRt());
        }
		errorLogService.saveErrorLog(request, ex);
		ResponseTemplate res = CommonEx.ex(ex);
        return ResponseUtil.response(res);
    }
}