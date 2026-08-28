package com.soluvis.bake.api.viewflow.auth;

import com.soluvis.bake.api.viewflow.auth.vo.ViewFlowLoginRequest;
import com.soluvis.bake.api.viewflow.auth.vo.ViewFlowLoginResponse;
import com.soluvis.bake.core.common.ResponseTemplate;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ViewFlowAuthService {
    private final static Logger logger = LoggerFactory.getLogger(ViewFlowAuthService.class);

    private final ViewFlowAuthFeignClient viewFlowAuthFeignClient;

    @Value("${viewflow.auth.email}")
    private String email;
    @Value("${viewflow.auth.password}")
    private String password;

    @Getter
    private String accessToken;

	public ResponseTemplate setAccessToken() {
        ResponseTemplate rt = new ResponseTemplate();

        ViewFlowLoginRequest body = new ViewFlowLoginRequest();
        body.setEmail(email);
        body.setPassword(password);

        ViewFlowLoginResponse res = viewFlowAuthFeignClient.getAccessToken(body);
        accessToken = res.getAccessToken();
        rt.setList(List.of(res));

        return rt;
	}
}