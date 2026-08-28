package com.soluvis.bake.app.config;

import com.soluvis.bake.core.security.CoreAuthenticationEntryPoint;
import jakarta.servlet.http.HttpServletResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configuration.WebSecurityCustomizer;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.annotation.web.configurers.HeadersConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import com.soluvis.bake.core.security.JwtAuthenticationFilter;

import lombok.RequiredArgsConstructor;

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

	static final Logger logger = LoggerFactory.getLogger(SecurityConfig.class);

	final JwtAuthenticationFilter jwtAuthenticationFilter;
    final CoreAuthenticationEntryPoint coreAuthenticationEntryPoint;

	static final String ERROR = "/error/**";

	static final String[] IGNORE_RESOURCES = new String[]{
            "/favicon.ico",
            "/assets/**",
            "/lib/**"
    };
	static final String[] PERMIT_ALL_APIS = new String[]{
            "/.well-known/**",
            "/health",
            "/actuator/**",
    };
	static final String[] PERMIT_ALL_PAGES = new String[]{
            ERROR
    };

	@Bean
	SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        jwtAuthenticationFilter.setPassResource(IGNORE_RESOURCES, PERMIT_ALL_APIS, PERMIT_ALL_PAGES);
		http
		.headers(headers -> headers.frameOptions(HeadersConfigurer.FrameOptionsConfig::sameOrigin))
		.anonymous(Customizer.withDefaults()) // 익명사용자 허용
		.sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)) // 세션 사용 안 함
		.authorizeHttpRequests(
				auth -> auth
				.requestMatchers(PERMIT_ALL_APIS).permitAll()
				.requestMatchers(PERMIT_ALL_PAGES).permitAll()
                .requestMatchers(IGNORE_RESOURCES).permitAll()
				.anyRequest().authenticated())
        .formLogin(AbstractHttpConfigurer::disable)
        .httpBasic(AbstractHttpConfigurer::disable)
		.csrf(AbstractHttpConfigurer::disable)
		.addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class)
		.cors(Customizer.withDefaults())
        .exceptionHandling(ex -> ex
            .authenticationEntryPoint(coreAuthenticationEntryPoint)
            .accessDeniedHandler((req, res, e) -> {
                res.sendError(HttpServletResponse.SC_FORBIDDEN, "Forbidden");
            })
        );

		return http.build();
	}
}