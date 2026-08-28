package com.soluvis.bake.app.config.security;

import java.io.IOException;
import java.time.Duration;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseCookie;
import org.springframework.security.core.Authentication;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

import com.soluvis.bake.core.security.JwtProviderUtil;
import com.soluvis.bake.core.security.SessionUser;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class BakeLoginSuccessHandler implements AuthenticationSuccessHandler{

	static final Logger logger = LoggerFactory.getLogger(BakeLoginSuccessHandler.class);

    @Value("${bake.portal.front.url}")
    private String frontUrl;

	@Override
	public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response,
			Authentication authentication) throws IOException, ServletException {
		SessionUser user = (SessionUser) authentication.getPrincipal();
		logger.info("Login success {}", user);

		String token = JwtProviderUtil.createToken(user);
		ResponseCookie jwtCookie = ResponseCookie.from("bake-token", token)
				.httpOnly(true)
				.secure(true)
				.path("/")
				.maxAge(Duration.ofHours(48))
				.sameSite("None")
				.build();
		response.addHeader("Set-Cookie", jwtCookie.toString());
        logger.info("{}", frontUrl);
		response.sendRedirect(frontUrl+"/portal");
	}

}