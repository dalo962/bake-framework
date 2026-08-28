package com.soluvis.bake.core.common;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

@Component
public class LoggingInterceptor implements HandlerInterceptor {

	private static final Logger logger = LoggerFactory.getLogger(LoggingInterceptor.class);

	@Override
	public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler)
			throws Exception {
        request.setAttribute("startTime", System.currentTimeMillis());
		logger.info("▶ START {} {}", request.getMethod(),
				request.getRequestURI()+(request.getQueryString()==null?"":"?"+request.getQueryString()));

		return HandlerInterceptor.super.preHandle(request, response, handler);
	}

    @Override
    public void afterCompletion(HttpServletRequest request, HttpServletResponse response, Object handler, Exception ex) throws Exception {
        long startTime = (long) request.getAttribute("startTime");
        long duration = System.currentTimeMillis() - startTime;

        if (ex != null) {
            logger.error("✖ END ERROR ({}ms) {} {}", duration, request.getMethod(), request.getRequestURI());
        } else {
            logger.info("◀ END ({}ms) {} {}", duration, request.getMethod(), request.getRequestURI());
        }

        HandlerInterceptor.super.afterCompletion(request, response, handler, ex);
    }

}
