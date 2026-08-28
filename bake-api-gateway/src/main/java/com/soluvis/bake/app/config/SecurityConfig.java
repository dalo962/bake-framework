package com.soluvis.bake.app.config;

import com.soluvis.bake.core.security.CoreAuthenticationEntryPoint;
import com.soluvis.bake.core.security.JwtAuthenticationFilter;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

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

	private final JwtAuthenticationFilter jwtAuthenticationFilter;
    private final CoreAuthenticationEntryPoint coreAuthenticationEntryPoint;

	private static final String[] PERMIT_ALL_APIS = new String[]{
            "/health",
            "/api/v1/**",
            "/actuator/**",
    };

	@Bean
	SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        jwtAuthenticationFilter.setPassResource(new String[]{}, PERMIT_ALL_APIS, new String[]{});
		http
		.anonymous(Customizer.withDefaults()) // 익명사용자 허용
		.sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)) // 세션 사용 안 함
		.authorizeHttpRequests(
				auth -> auth
				.requestMatchers(PERMIT_ALL_APIS).permitAll()
				.anyRequest().authenticated())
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