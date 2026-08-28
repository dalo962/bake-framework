package com.soluvis.bake.core.common;

import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.converter.HttpMessageConverter;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.util.List;

@Configuration
@RequiredArgsConstructor
public class WebMvcConfig implements WebMvcConfigurer {

	private final LoggingInterceptor paramLoggingInterceptor;

	@Override
	public void addInterceptors(InterceptorRegistry registry) {
        WebMvcConfigurer.super.addInterceptors(registry);
        registry.addInterceptor(paramLoggingInterceptor)
                .addPathPatterns("/**")
                .excludePathPatterns(
                        "/lib/**",
                        "/assets/**",
                        "/templates/**",
                        "/public/**",
                        "/resources/**",
                        "/favicon.ico",
                        "/error",
                        "/.well-known/**"
                );
	}

	@Override
	public void extendMessageConverters(List<HttpMessageConverter<?>> converters) {
		WebMvcConfigurer.super.extendMessageConverters(converters);
	}


}
