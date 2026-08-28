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

import java.util.Enumeration;
import java.util.Properties;

@Component
@RequiredArgsConstructor
public class InitApplication {
	private static final Logger logger = LoggerFactory.getLogger(InitApplication.class);

	private final PasswordEncoder bCryptPasswordEncoder;

	@PostConstruct
	public void init() {
		logger.info("{}", "@@PostConstruct");
	}

}
