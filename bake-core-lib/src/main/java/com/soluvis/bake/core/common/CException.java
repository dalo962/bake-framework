package com.soluvis.bake.core.common;

import lombok.Getter;

@Getter
public class CException extends RuntimeException {

	static final long serialVersionUID = 1L;
	final String errorCode;
	final String dtlMessage;
	final boolean errorPopup;
    final ResponseTemplate rt;

    public CException(ResponseTemplate rt) {
        this.errorCode = rt.getResponseCode();
        this.dtlMessage = rt.getResponseMessage();
        this.errorPopup = false;
        this.rt = rt;
    }
	public CException(String errorCode, String message, String dtlMessage) {
		super(message);
        this.errorCode = errorCode;
        this.dtlMessage = dtlMessage;
        this.errorPopup = false;
        this.rt = null;
	}

	public CException(String errorCode, String message, String dtlMessage, boolean errorPopup) {
		super(message);
        this.errorCode = errorCode;
        this.dtlMessage = dtlMessage;
        this.errorPopup = errorPopup;
        this.rt = null;
	}
}
