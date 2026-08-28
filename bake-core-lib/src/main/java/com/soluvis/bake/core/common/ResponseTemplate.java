package com.soluvis.bake.core.common;

import java.time.LocalDateTime;
import java.util.List;

import lombok.Data;
import org.springframework.http.HttpStatus;

@Data
public class ResponseTemplate {
	
	public ResponseTemplate() {};
	
    private HttpStatus httpStatus = HttpStatus.OK;
	private int status = HttpStatus.OK.value();
	private String responseCode = "success";
	private String responseMessage = "Success";
	private String detailMsg;
	private boolean errorPopup = false;
	private LocalDateTime timestamp;
	private List<?> list;
    private int executeCnt;

	public ResponseTemplate(HttpStatus httpStatus, List<?> list) {
		this.httpStatus = httpStatus;
        this.status = httpStatus.value();
        this.timestamp = LocalDateTime.now();
        this.list = list;
    }

    public ResponseTemplate(List<?> list) {
        this.timestamp = LocalDateTime.now();
        this.list = list;
    }

    public void setHttpStatus(HttpStatus httpStatus) {
        this.httpStatus = httpStatus;
        this.status = httpStatus.value();
    }
}
