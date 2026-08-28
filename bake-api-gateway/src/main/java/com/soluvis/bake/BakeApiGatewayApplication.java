package com.soluvis.bake;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;

@EnableFeignClients
@SpringBootApplication
public class BakeApiGatewayApplication {

    public static void main(String[] args) {
        SpringApplication.run(BakeApiGatewayApplication.class, args);
    }

}
