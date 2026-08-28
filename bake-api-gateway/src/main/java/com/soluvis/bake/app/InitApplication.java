package com.soluvis.bake.app;

import com.soluvis.bake.api.viewflow.auth.ViewFlowAuthService;
import com.soluvis.bake.core.common.ResponseTemplate;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class InitApplication {
	private static final Logger logger = LoggerFactory.getLogger(InitApplication.class);

	private final PasswordEncoder bCryptPasswordEncoder;
    private final ViewFlowAuthService viewFlowAuthService;

	@PostConstruct
	public void init() {
		logger.info("{}", "@@PostConstruct");
//        getViewFlowAccessToken();
	}

    private void getViewFlowAccessToken() {
        logger.info("getViewFlowAccessToken");
        ResponseTemplate rt = viewFlowAuthService.setAccessToken();
        logger.info("{}", rt.getList());
    }

}
