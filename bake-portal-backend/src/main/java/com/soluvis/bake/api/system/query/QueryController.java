package com.soluvis.bake.api.system.query;

import com.soluvis.bake.core.common.CException;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.ResponseUtil;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.StringUtils;
import org.apache.commons.lang3.exception.ExceptionUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/system/query")
@RequiredArgsConstructor
public class QueryController {

    private static final Logger logger = LoggerFactory.getLogger(QueryController.class);

    private static final int MAX_LIMIT = 10000;

    private final JdbcTemplate jdbcTemplate;

    @PostMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchProgramList(
            @RequestBody Map<String, Object> body
    ) {
        String strQuery = (String) body.getOrDefault("query", "");
        strQuery = strQuery.trim();
        int strLimit = (int) body.getOrDefault("limit", 1000);
        if (StringUtils.isEmpty(strQuery)) {
            throw new CException(HttpStatus.BAD_REQUEST.name(), "NO_INPUT", "내용을 입력해주세요.");
        }
        if (strLimit > MAX_LIMIT) {
            throw new CException(HttpStatus.BAD_REQUEST.name(), "OVER_LIMIT", "LIMIT는 " + MAX_LIMIT + "을(를) 초과할 수 없습니다.");
        }

        strQuery = StringUtils.removeEnd(strQuery, ";");
        strQuery = strQuery.concat(" LIMIT " + strLimit);

        try {
            ResponseTemplate rt = new ResponseTemplate();
            rt.setList(jdbcTemplate.queryForList(strQuery));
            return ResponseUtil.response(rt);
        } catch (Exception e) {
            String errorCause = e.getCause().toString();
            String errorMessage = e.getMessage();
            String exceptionMessage = ExceptionUtils.getStackTrace(e);
            logger.info("{}", exceptionMessage);
            throw new CException(HttpStatus.BAD_REQUEST.name(), "QUERY_ERROR", errorMessage + "\n:" + errorCause, true);
        }
    }
}