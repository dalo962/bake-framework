
package com.soluvis.bake.api.cme.strategy;

import com.soluvis.bake.api.cme.strategy.vo.Strategy;
import com.soluvis.bake.core.common.ResponseTemplate;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;

import java.util.List;

@FeignClient(name = "StrategyFeignClient", url = "${bake.apigw.url}")
public interface StrategyFeignClient {

    @PostMapping(value = "/api/v1/viewflow/ivr", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    ResponseTemplate setIvrStrategies();
}
