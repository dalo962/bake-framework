package com.soluvis.bake.api.viewflow.ivr;

import com.soluvis.bake.api.viewflow.config.ViewFlowFeignServiceHeaderConfig;
import com.soluvis.bake.api.viewflow.ivr.vo.IvrStrategyResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.GetMapping;

@FeignClient(name = "ViewFlowIvrFeignClient", url = "${viewflow.url}", configuration = ViewFlowFeignServiceHeaderConfig.class)
public interface ViewFlowIvrFeignClient {

    @GetMapping(value = "/api/v1/ivr/strategies", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    IvrStrategyResponse getIvrStrategies();
}
