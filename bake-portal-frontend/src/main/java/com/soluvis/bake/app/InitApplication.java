package com.soluvis.bake.app;

import javax.crypto.SecretKey;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class InitApplication {
	static final Logger logger = LoggerFactory.getLogger(InitApplication.class);

	final PasswordEncoder bCryptPasswordEncoder;

	@PostConstruct
	public void init() {
//		SecretKey key = Keys.secretKeyFor(SignatureAlgorithm.HS256);
//		String password = bCryptPasswordEncoder.encode("abcd");
		logger.info("{}", "@@PostConstruct");
//		// HS256 기준 안전한 랜덤 키 생성
//
//        // Base64로 인코딩해서 출력 (환경 변수나 config에 저장 가능)
//        String base64Key = java.util.Base64.getEncoder().encodeToString(key.getEncoded());
//        System.out.println("Base64 Encoded Secret Key: " + base64Key);
//		logger.info("{}", password);
	}

}
