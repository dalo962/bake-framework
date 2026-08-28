package com.soluvis.bake.app.config.security;

import com.soluvis.bake.core.security.CoreAuthenticationEntryPoint;
import com.soluvis.bake.core.security.SessionUser;
import com.soluvis.bake.core.util.SessionUtils;
import jakarta.servlet.http.HttpServletResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configuration.WebSecurityCustomizer;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.Authentication;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import com.soluvis.bake.core.security.JwtAuthenticationFilter;

import lombok.RequiredArgsConstructor;
import org.springframework.security.web.authentication.logout.LogoutFilter;

/**
 * 클래스 설명	: BAKE Security 관련 메인
 * @Class Name 	: BakeSecurityConfig
 * @date   		: 2025. 10. 23.
 * @author   	: kriverds
 * @version		: 1.0
 * ----------------------------------------
 * @notify
 *
 */
@Configuration
@EnableWebSecurity // 스프링 시큐리티 활성화
@EnableMethodSecurity(securedEnabled = true) // 메서드 보안 활성화
@RequiredArgsConstructor
public class SecurityConfig {

    @Value("${bake.portal.front.url}")
    private String portalFrontUrl;

	private static final Logger logger = LoggerFactory.getLogger(SecurityConfig.class);

	private final DaoAuthenticationProvider daoAuthenticationProvider;
	private final JwtAuthenticationFilter jwtAuthenticationFilter;
	private final BakeLoginSuccessHandler bakeLoginSuccessHandler;
	private final BakeLogoutSuccessHandler bakeLogoutSuccessHandler;
    private final CoreAuthenticationEntryPoint coreAuthenticationEntryPoint;
    private final SessionUtils sessionUtils;

	private static final String LOGIN_PAGE = "/login";
	private static final String LOGIN_API = "/auth/login";
	private static final String ERROR = "/error";
	private static final String LOGOUT_API = "/logout";

	private static final String[] IGNORE_RESOURCES = new String[]{
    };
	private static final String[] PERMIT_ALL_APIS = new String[]{
            "/.well-known/**",
            "/health",
            "/actuator/**",
            LOGIN_API
    };
	private static final String[] PERMIT_ALL_PAGES = new String[]{
            ERROR
    };

	@Bean
	WebSecurityCustomizer ignoringCustomizer() {
		return web -> web.ignoring().requestMatchers(IGNORE_RESOURCES);
	}


	@Bean
	SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        jwtAuthenticationFilter.setPassResource(IGNORE_RESOURCES, PERMIT_ALL_APIS, PERMIT_ALL_PAGES);
		http
		.anonymous(Customizer.withDefaults()) // 익명사용자 허용
		.sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)) // 세션 사용 안 함
		.authorizeHttpRequests(
				auth -> auth
				.requestMatchers(PERMIT_ALL_APIS).permitAll()
				.requestMatchers(PERMIT_ALL_PAGES).permitAll()
				.anyRequest().authenticated())
		.formLogin(form -> form.loginPage(portalFrontUrl+LOGIN_PAGE).loginProcessingUrl(LOGIN_API).successHandler(bakeLoginSuccessHandler).permitAll()
                .failureHandler((request, response, exception) -> {
                    String username = request.getParameter("username"); // 여기 중요

                    logger.warn("Login Fail - username: {}", username);
                    if (exception instanceof BadCredentialsException) {
                        response.sendRedirect(portalFrontUrl+"/login?error=bad_credentials");
                    } else {
                        response.sendRedirect(portalFrontUrl+"/login?error=etc");
                    }
                }))
        .logout(logout ->
                logout.logoutUrl(LOGOUT_API).logoutSuccessHandler(bakeLogoutSuccessHandler))
		.csrf(AbstractHttpConfigurer::disable)
		.authenticationProvider(daoAuthenticationProvider)
		.addFilterBefore(jwtAuthenticationFilter, LogoutFilter.class)
		.cors(Customizer.withDefaults())
        .exceptionHandling(ex -> ex
            .authenticationEntryPoint(coreAuthenticationEntryPoint)
            .accessDeniedHandler((req, res, e) -> {
                res.sendError(HttpServletResponse.SC_FORBIDDEN, "Forbidden");
            })
        )
		;

		return http.build();
	}
}