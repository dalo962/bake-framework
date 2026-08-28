package com.soluvis.bake.core.security;

import java.io.IOException;
import java.util.Enumeration;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.soluvis.bake.core.common.ResponseTemplate;
import org.apache.commons.lang3.StringUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.AuthenticationEntryPoint;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.stereotype.Component;

@Component
public class CoreAuthenticationEntryPoint implements AuthenticationEntryPoint {

    private final ObjectMapper om = new ObjectMapper();
    @Value("${bake.portal.front.url}")
    private String portalFrontUrl;

	static final Logger logger = LoggerFactory.getLogger(CoreAuthenticationEntryPoint.class);

    /**
     * 필터 인증 실패 시 호출
     *
     * 1. API/HTML 요청 구분
     * 2. HTML 요청일 경우 로그인 페이지로 리다이렉트
     * 3. API 요청일 경우 403 에러 발생 시킴
     */
	@Override
	public void commence(HttpServletRequest request, HttpServletResponse response,
			AuthenticationException authException) throws IOException, ServletException {
        logger.warn("auth Fail [{}] {}", request.getRequestURI(), authException.getMessage());

        String authFail = (String) request.getAttribute("authFail");
        String contentType = request.getHeader("content-type");
        boolean isAjax = StringUtils.equals("application/json", contentType);
        logger.info("{}", isAjax);
        String secFetchDest = request.getHeader("Sec-Fetch-Dest");
        logger.info("{}", secFetchDest);
        if (!isAjax) {
            String redirectUrl = "";
            if("iframe".equals(secFetchDest)) {
                redirectUrl = "/error/auth-fail?error=";
            } else {
                redirectUrl = portalFrontUrl+"/login?error=";
            }

            if(authFail != null) {
                redirectUrl += authFail;
            }
//            logger.error("send redirect {}", portalFrontUrl+redirectUrl);
            response.sendRedirect(redirectUrl);
        } else {
            logger.error("ajax fail {}", HttpServletResponse.SC_UNAUTHORIZED);

            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            response.setContentType("application/json;charset=UTF-8");

            ResponseTemplate rt = new ResponseTemplate();
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("unauthorized");
            rt.setResponseMessage("토큰이 만료되었거나 잘못되었습니다. 다시 로그인해 주세요.");
            rt.setDetailMsg(authException.getMessage());

            response.getWriter().write(om.writeValueAsString(rt));
        }
	}
}