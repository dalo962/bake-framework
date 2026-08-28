package com.soluvis.bake.core.security;

import com.soluvis.bake.core.util.ApplicationUtils;
import com.soluvis.bake.core.util.IdGenerator;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.JwtException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.Setter;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.slf4j.MDC;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.util.AntPathMatcher;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

/**
 * 클래스 설명	: JWT Token 인증 및 처리
 *
 * @author : kriverds
 * @version : 1.0 ----------------------------------------
 * @Class Name : JwtAuthenticationFilter
 * @date : 2025. 10. 23.
 * @notify
 */
@Component
@Setter
@RequiredArgsConstructor
public class JwtAuthenticationFilter extends OncePerRequestFilter{

	static final Logger logger = LoggerFactory.getLogger(JwtAuthenticationFilter.class);

    private final ApplicationUtils applicationUtils;

    private String[] IGNORE_RESOURCES = null;
    private String[] PERMIT_ALL_APIS = null;
    private String[] PERMIT_ALL_PAGES = null;

    private static final AntPathMatcher ANT_PATH_MATCHER = new AntPathMatcher();

    /**
     * JWT 토큰 인증 필터
     * 1. 로깅에 사용 될 tid 세팅
     * 2. token 검증
     * 3. 검증 실패 시 Ignore Resource 여부 확인
     * 4. 검증 실패 시 CoreAuthenticationEntryPoint로 전파
     * 5. tid 클리어
     */
	@Override
	protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
			throws ServletException, IOException {
        MDC.put("tid", IdGenerator.generateTSID()); // tid 세팅 (jobId 개념)

        String uri =  request.getRequestURI();
        logger.info("doFilterInternal {}", uri);
		String token = JwtProviderUtil.getTokenFromCookie(request);
        try {
            if(token != null) {
                JwtProviderUtil.validateToken(token);
                SessionUser user = JwtProviderUtil.getSessionUser(token);
                UsernamePasswordAuthenticationToken authentication = new UsernamePasswordAuthenticationToken(user, null, user.getAuthorities());
                SecurityContextHolder.getContext().setAuthentication(authentication);
            } else {
                boolean isPermit = false;
                List<String> total = new ArrayList<>();
                total.addAll(Arrays.asList(PERMIT_ALL_APIS));
                total.addAll(Arrays.asList(PERMIT_ALL_PAGES));

                for (String pattern : total) {
                    if (ANT_PATH_MATCHER.match(pattern, uri)) {
                        isPermit = true;
                        break;
                    }
                }
                if (!isPermit) {
                    logger.warn("JwtAuthenticationFilter fail token is null");
                    request.setAttribute("authFail", "un_authorized");
                }
            }
        } catch (ExpiredJwtException e) {
            logger.warn("JWT expired [{}]", e.getMessage());
            request.setAttribute("authFail", "token_expired");
        } catch (JwtException e) {
            logger.error("Invalid JWT", e);
            request.setAttribute("authFail", "invalid_token");
        } catch (Exception e) {
            logger.error("unknown JWT error", e);
        }

        try{
            filterChain.doFilter(request, response);
        } finally{
             MDC.clear(); // tid 정리
        }
	}

    /**
     * 외부에서 Ignore Resource 설정
     */
    public void setPassResource(String[] ignoreResources, String[] permitAllApis, String[] permitAllPages) {
        this.IGNORE_RESOURCES = ignoreResources;
        this.PERMIT_ALL_APIS = permitAllApis;
        this.PERMIT_ALL_PAGES = permitAllPages;
    }

    /**
     * Ignore Resource Filter 강제 통과 처리
     */
    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) throws ServletException {
        String uri = request.getRequestURI();
        for (String pattern : IGNORE_RESOURCES) {
            if(ANT_PATH_MATCHER.match(pattern, uri)) {
                return true;
            }
        }
        return false;
    }
}
