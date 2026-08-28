package com.soluvis.bake.app.config.security;

import com.soluvis.bake.core.security.SessionUser;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseCookie;
import org.springframework.security.core.Authentication;
import org.springframework.security.web.authentication.logout.LogoutSuccessHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;

@Component
@RequiredArgsConstructor
public class BakeLogoutSuccessHandler implements LogoutSuccessHandler{

    @Value("${bake.portal.front.url}")
    private String portalFrontUrl;

	private static final Logger logger = LoggerFactory.getLogger(BakeLogoutSuccessHandler.class);

	@Override
	public void onLogoutSuccess(HttpServletRequest request, HttpServletResponse response, Authentication authentication)
			throws IOException, ServletException {
        SessionUser user = (SessionUser) authentication.getPrincipal();
		logger.info("Logout success {}", user);

        // JWT 쿠키 삭제
    	ResponseCookie jwtCookie = ResponseCookie.from("bake-token", "")
				.httpOnly(true)
				.secure(true)
				.path("/")
				.maxAge(0)
				.sameSite("None")
				.build();
    	response.addHeader("Set-Cookie", jwtCookie.toString());

    	response.sendRedirect(portalFrontUrl+"/login?logout");
	}

}