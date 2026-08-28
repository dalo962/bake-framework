package com.soluvis.bake.core.util;

import com.soluvis.bake.core.security.SessionUser;
import lombok.Data;
import lombok.Getter;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

/**
 * 클래스 설명	: Security 인증정보에서 사용자 정보 관리
 * @Class Name 	: SessionUtils
 * @date   		: 2025. 11. 14.
 * @author   	: kriverds
 * @version		: 1.0
 * ----------------------------------------
 * @notify
 *
 */
@Component
@Getter
public class ApplicationUtils {

    @Value("${bake.application.id}")
    Long applicationId;
}
