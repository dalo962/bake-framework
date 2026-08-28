package com.soluvis.bake.api.viewflow.config;

import com.soluvis.bake.api.viewflow.auth.ViewFlowAuthService;
import feign.RequestInterceptor;
import feign.RequestTemplate;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@RequiredArgsConstructor
public class ViewFlowFeignServiceHeaderInterceptor implements RequestInterceptor {

	private final Logger logger = LoggerFactory.getLogger(ViewFlowFeignServiceHeaderInterceptor.class);

    private final ViewFlowAuthService viewFlowAuthService;

	@Override
	public void apply(RequestTemplate template) {
		template.header("Authorization", "Bearer " + viewFlowAuthService.getAccessToken());
	}
}
