package com.soluvis.bake.api.viewflow.config;

import com.soluvis.bake.api.viewflow.auth.ViewFlowAuthService;
import feign.RequestInterceptor;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
@RequiredArgsConstructor
public class ViewFlowFeignServiceHeaderConfig {

    private final ViewFlowAuthService viewFlowAuthService;

    @Bean
    RequestInterceptor apimRequestInterceptor() {
		return new ViewFlowFeignServiceHeaderInterceptor(viewFlowAuthService);
	}
}
