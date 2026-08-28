package com.soluvis.bake.app.config;

import com.zaxxer.hikari.HikariDataSource;
import org.apache.ibatis.session.SqlSessionFactory;
import org.mybatis.spring.SqlSessionFactoryBean;
import org.mybatis.spring.SqlSessionTemplate;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.boot.jdbc.DataSourceBuilder;
import org.springframework.context.ApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.jdbc.datasource.DataSourceTransactionManager;
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.transaction.annotation.EnableTransactionManagement;

import javax.sql.DataSource;
import java.util.Properties;

/**
 * @Class 		: DataSourceConfig
 * @date   		: 2025. 2. 17.
 * @author   	: PA2412013
 * ----------------------------------------
 * @notify
 *  DataSource 설정 클래스
 *
 *  1. application properties의 db.config prefix를 읽어 Datasource 설정
 *  2. lockProvider 사용하여 배치 수행시 한개의 서버에서만 동작 하도록 설정.
 *  3. mybatis-config.xml 통하여 Alias 추가
 */
@Configuration
@EnableTransactionManagement
public class DataSourceConfig {

    @Value("${spring.profiles.active}")
    private String profile;

	/**
	 * @Method		: dbDataSource
	 * @date   		: 2025. 2. 17.
	 * @author   	: PA2412013
	 * ----------------------------------------
	 * @notify
	 *  1. db.config를 prefix로 Datasource 생성
	 */
	@Bean(name = "dataSource")
	@ConfigurationProperties(prefix = "db.config")
	DataSource dbDataSource() {
		return DataSourceBuilder.create().type(HikariDataSource.class).build();
	}

	/**
	 * @Method		: dbSqlSessionFactory
	 * @date   		: 2025. 2. 17.
	 * @author   	: PA2412013
	 * ----------------------------------------
	 * @notify
	 *  1. Mapper 경로 설정
	 *  2. Config 파일 설정
	 */
	@Bean(name = "sessionFactory")
	SqlSessionFactory dbSqlSessionFactory(
			@Qualifier("dataSource") DataSource dbDataSource,
			ApplicationContext applicationContext) throws Exception {
		SqlSessionFactoryBean sqlSessionFactoryBean = new SqlSessionFactoryBean();
		sqlSessionFactoryBean.setDataSource(dbDataSource);
		sqlSessionFactoryBean.setMapperLocations(applicationContext.getResources("classpath*:mapper/**/*.xml"));
		sqlSessionFactoryBean.setConfigLocation(applicationContext.getResource("classpath:mybatis-config.xml"));
		sqlSessionFactoryBean.setTypeAliasesPackage("com.soluvis.bake.**");

        Properties properties = new Properties();
        if ("prd".equals(profile)) {
            properties.setProperty("schemaWink1", "dc_wink1");
            properties.setProperty("schemaWink2", "dc_wink2");
            properties.setProperty("schemaBake", "dc_bake");
            properties.setProperty("schemaWdm1", "dc_wdm1");
            properties.setProperty("schemaGivr", "dc_givr");
        } else {
            properties.setProperty("schemaBake", "bake_dev");
            properties.setProperty("schemaCommon", "common_dev");
        }
        sqlSessionFactoryBean.setConfigurationProperties(properties);
		return sqlSessionFactoryBean.getObject();
	}

	/**
	 * @Method		: dbSqlSessionTemplateSimple
	 * @date   		: 2025. 3. 25.
	 * @author   	: PA2412013
	 * ----------------------------------------
	 * @notify
	 *  SqlSessionTemplate 설정
	 */
	@Bean(name = "sessionTemplate")
	SqlSessionTemplate dbSqlSessionTemplateSimple(
			@Qualifier("sessionFactory") SqlSessionFactory dbSqlSessionFactory){
		return new SqlSessionTemplate(dbSqlSessionFactory);
	}

	/**
	 * @Method		: txManager
	 * @date   		: 2025. 2. 17.
	 * @author   	: PA2412013
	 * ----------------------------------------
	 * @notify
	 *  1. 작업을 트랜잭션 단위로 묶을 경우 사용
	 *  2. @Transactional 어노테이션으로 메서드에 설정하여 사용
	 */
	@Bean(name = "transactionManager")
	PlatformTransactionManager txManager(
			@Qualifier("dataSource") DataSource ds){
		return new DataSourceTransactionManager(ds);
	}
}
