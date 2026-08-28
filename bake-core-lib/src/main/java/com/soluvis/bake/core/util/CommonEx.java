package com.soluvis.bake.core.util;

import com.soluvis.bake.core.common.CException;
import com.soluvis.bake.core.common.ResponseTemplate;
import org.apache.ibatis.type.TypeException;
import org.json.JSONException;
import org.mybatis.spring.MyBatisSystemException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.BadSqlGrammarException;

import java.sql.SQLException;
import java.sql.SQLRecoverableException;

/**
 * 클래스 설명	: 공통 에러처리 클래스
 * @Class Name 	: CommonEx
 * @date   		: 2025. 11. 14.
 * @author   	: kriverds
 * @version		: 1.0
 * ----------------------------------------
 * @notify
 *
 */
public class CommonEx {

	CommonEx(){}

	private static final Logger logger = LoggerFactory.getLogger(CommonEx.class);

	/**
	 * 메서드 설명	: Exception을 받아 공통으로 처리
	 * @Method Name : ex
	 * @date   		: 2025. 11. 14.
	 * @author   	: kriverds
	 * @version		: 1.0
	 * ----------------------------------------
	 * @notify
	 *
	 */
	public static ResponseTemplate ex(Exception ex) {
		logger.error("###Error", ex);
		HttpStatus hs;

        String errorCode = "";
		String errorMsg = "";
		String errDtlMsg = "";
		boolean errorPopup = false;
		try {
			if(ex instanceof ClassCastException) {
				hs = HttpStatus.BAD_REQUEST;
                errorCode = "parameter";
				errorMsg = "check parameter type";
				errDtlMsg = ex.getMessage();
			} else if(ex instanceof SQLRecoverableException) {
				hs = HttpStatus.INTERNAL_SERVER_ERROR;
                errorCode = "db";
				errorMsg = "DB Connection ERROR";
				errDtlMsg = ex.getMessage();
			} else if(ex instanceof MyBatisSystemException || ex instanceof TypeException) {
				hs = HttpStatus.INTERNAL_SERVER_ERROR;
                errorCode = "db";
				errorMsg = "Mybatis ERROR";
				errDtlMsg = ex.getMessage();
			} else if(ex instanceof SQLException) {
				hs = HttpStatus.INTERNAL_SERVER_ERROR;
                errorCode = "db";
				errorMsg = "Database ERROR";
				errDtlMsg = ex.getMessage();
			}else if(ex instanceof BadSqlGrammarException) {
				hs = HttpStatus.INTERNAL_SERVER_ERROR;
                errorCode = "db";
				errorMsg = "SQL ERROR";
				errDtlMsg = ex.getMessage();
			} else if(ex instanceof JSONException) {
				hs = HttpStatus.BAD_REQUEST;
                errorCode = "json";
				errorMsg = "JSON ERROR";
				errDtlMsg = ex.getMessage();
			} else if(ex instanceof CException pex) {
				hs = HttpStatus.valueOf(pex.getErrorCode());
                errorCode = pex.getErrorCode();
				errorMsg = pex.getMessage();
				errDtlMsg = pex.getDtlMessage();
				errorPopup = pex.isErrorPopup();
			} else {
				hs = HttpStatus.INTERNAL_SERVER_ERROR;
                errorCode = ex.getClass().getName();
				errDtlMsg = ex.getMessage();
			}
		} catch (Exception e) {
			hs = HttpStatus.INTERNAL_SERVER_ERROR;
            errorCode = ex.getClass().getName();
            errDtlMsg = ex.getMessage();
		}
		ResponseTemplate res = new ResponseTemplate();
        res.setHttpStatus(hs);
        res.setResponseCode(errorCode);
		res.setResponseMessage(errorMsg);
		res.setDetailMsg(errDtlMsg);
		res.setErrorPopup(errorPopup);
		logger.error("{}", res);
		return res;
	}
}
