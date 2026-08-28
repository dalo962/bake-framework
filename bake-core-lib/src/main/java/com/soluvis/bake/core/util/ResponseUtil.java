package com.soluvis.bake.core.util;

import java.time.LocalDateTime;
import java.util.Collections;
import java.util.List;
import java.util.Optional;

import org.apache.commons.lang3.StringUtils;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import com.soluvis.bake.core.common.ResponseTemplate;

/**
 * 클래스 설명	: API 응답을 통일하기 위한 유틸
 * @Class Name 	: ResponseUtil
 * @date   		: 2025. 11. 14.
 * @author   	: kriverds
 * @version		: 1.0
 * ----------------------------------------
 * @notify
 *
 */
public class ResponseUtil {
	ResponseUtil(){}

    public static ResponseEntity<ResponseTemplate> response(ResponseTemplate rt) {
        HttpStatus httpStatus = rt.getHttpStatus();
        rt.setTimestamp(LocalDateTime.now());
        if(httpStatus.isError()) {
            return ResponseEntity.status(rt.getHttpStatus()).body(rt);
        } else {
            return ResponseEntity.ok(rt);
        }
    }

    /**
     * 메서드 설명	: 성공 시 list를 첨부
     * @Method Name : ok
     * @date   		: 2025. 11. 14.
     * @author   	: kriverds
     * @version		: 1.0
     * ----------------------------------------
     * @notify
     *
     */
//    public static ResponseEntity<ResponseTemplate> ok(List<?> list) {
//        ResponseTemplate body = new ResponseTemplate(
//                HttpStatus.OK.value(),
//                list
//        );
//        body.setResponseMessage("Success");
//        return ResponseEntity.ok(body);
//    }
//    public static ResponseEntity<ResponseTemplate> ok(List<?> list, String detailMessage) {
//        ResponseTemplate body = new ResponseTemplate(
//                HttpStatus.OK.value(),
//                list
//        );
//        body.setResponseMessage("Success");
//        body.setDetailMsg(detailMessage);
//        return ResponseEntity.ok(body);
//    }
//    public static ResponseEntity<ResponseTemplate> ok(List<?> list, String message, String detailMessage) {
//        ResponseTemplate body = new ResponseTemplate(
//                HttpStatus.OK.value(),
//                list
//        );
//        body.setResponseMessage(message);
//        body.setDetailMsg(detailMessage);
//        return ResponseEntity.ok(body);
//    }
//
//    /**
//     * 메서드 설명	: 단일 응답을 list 첫번째에 첨부
//     * @Method Name : ok
//     * @date   		: 2025. 11. 14.
//     * @author   	: kriverds
//     * @version		: 1.0
//     * ----------------------------------------
//     * @notify
//     *
//     */
//    public static ResponseEntity<ResponseTemplate> ok(Object obj) {
//        return ok(Optional.ofNullable(obj)
//                .map(Collections::singletonList)
//                .orElseGet(Collections::emptyList));
//    }
//    public static ResponseEntity<ResponseTemplate> ok(Object obj, String detailMessage) {
//        return ok(Optional.ofNullable(obj)
//                .map(Collections::singletonList)
//                .orElseGet(Collections::emptyList), detailMessage);
//    }
//    public static ResponseEntity<ResponseTemplate> ok(Object obj, String message, String detailMessage) {
//        return ok(Optional.ofNullable(obj)
//                .map(Collections::singletonList)
//                .orElseGet(Collections::emptyList), message, detailMessage);
//    }
//
//    /**
//     * 메서드 설명	: 실패
//     * @Method Name : fail
//     * @date   		: 2025. 11. 14.
//     * @author   	: kriverds
//     * @version		: 1.0
//     * ----------------------------------------
//     * @notify
//     *
//     */
//    public static ResponseEntity<ResponseTemplate> fail(HttpStatus status, String message, String detailMessage) {
//        ResponseTemplate body = new ResponseTemplate(
//                status.value(),
//                Collections.emptyList()
//        );
//        body.setResponseMessage(message);
//        body.setDetailMsg(detailMessage);
//        return ResponseEntity.status(status).body(body);
//    }
}
