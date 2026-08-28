
package com.soluvis.bake.api.viewflow.auth;

import com.soluvis.bake.api.viewflow.auth.vo.ViewFlowLoginRequest;
import com.soluvis.bake.api.viewflow.auth.vo.ViewFlowLoginResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.PostMapping;

@FeignClient(name = "ViewFlowAuthFeignClient", url = "${viewflow.url}")
public interface ViewFlowAuthFeignClient {

    @PostMapping(value = "/auth/login", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    ViewFlowLoginResponse getAccessToken(
        ViewFlowLoginRequest body
    );
}
