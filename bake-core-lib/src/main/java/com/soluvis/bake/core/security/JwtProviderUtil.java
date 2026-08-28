package com.soluvis.bake.core.security;

import java.nio.charset.StandardCharsets;
import java.security.Key;
import java.util.Date;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.fasterxml.jackson.databind.ObjectMapper;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import io.jsonwebtoken.security.SignatureException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;

/**
 * 클래스 설명	: JWT Token 관리
 * @Class Name 	: BakeJwtTokenProvider
 * @date   		: 2025. 10. 23.
 * @author   	: kriverds
 * @version		: 1.0
 * ----------------------------------------
 * @notify
 *
 */
public class JwtProviderUtil {

	JwtProviderUtil() {}

	static final String SECRET_KEY = System.getProperty("authTokenKey");
	static final Key SIGNING_KEY = Keys.hmacShaKeyFor(SECRET_KEY.getBytes(StandardCharsets.UTF_8));
	static final long EXPIRATION_MS = 1_000L * 60L * 60L * 24L; // 24시간
//    static final long EXPIRATION_MS = 1_000L * 5L; // 5초
	static final ObjectMapper om = new ObjectMapper();

	static final Logger logger = LoggerFactory.getLogger(JwtProviderUtil.class);

	public static String createToken(SessionUser sUser) {
		String jwtToken = "";
		try {

			String userJson = om.writeValueAsString(sUser);

			jwtToken = Jwts.builder()
							.setSubject(sUser.getUserCd())
							.claim("sessionUser", userJson)
							.setIssuedAt(new Date())
							.setExpiration(new Date(System.currentTimeMillis() + EXPIRATION_MS))
							.signWith(SIGNING_KEY, SignatureAlgorithm.HS256)
							.compact();
		} catch (Exception e) {
			logger.error("Token create failed.", e);
		}
		return jwtToken;
	}

	public static SessionUser getSessionUser(String token) {
		try {
			Claims claims = Jwts.parserBuilder()
								.setSigningKey(SIGNING_KEY)
								.build()
								.parseClaimsJws(token)
								.getBody();
			String userJson = claims.get("sessionUser").toString();
			return om.readValue(userJson, SessionUser.class);
		} catch (Exception e) {
			logger.error("Token parse failed. {}", token, e);
			return null;
		}
	}

	public static String getUserCd(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(SIGNING_KEY)
                .build()
                .parseClaimsJws(token)
                .getBody()
                .getSubject();
    }

    // Token 인증 실패시 Exception 발생
	public static void validateToken(String token) {
        Jwts.parserBuilder().setSigningKey(SIGNING_KEY).build().parseClaimsJws(token);
	}

	public static String getTokenFromCookie(HttpServletRequest request) {
		if(request.getCookies() == null) {
			return null;
		}

		for(Cookie c : request.getCookies()) {
			if("bake-token".equals(c.getName())) {
				return c.getValue();
			}
		}
		return null;
	}

}
