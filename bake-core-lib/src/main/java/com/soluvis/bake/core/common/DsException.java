package com.soluvis.bake.core.common;

import lombok.Getter;

@Getter
public class DsException extends RuntimeException {

	static final long serialVersionUID = 1L;
    final ResponseTemplate rt;

    public DsException(ResponseTemplate rt) {
        this.rt = rt;
    }
}
