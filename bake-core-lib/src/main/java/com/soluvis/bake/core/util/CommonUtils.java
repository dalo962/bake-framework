package com.soluvis.bake.core.util;

import java.util.Map;

public class CommonUtils {
	CommonUtils(){}

	/**
	 * 메서드 설명	: Map에 default값 설정하여 반환
	 * @Method Name : getOrDefault
	 * @date   		: 2025. 11. 11.
	 * @author   	: kriverds
	 * @version		: 1.0
	 * ----------------------------------------
	 * @notify
	 *
	 */
	@SuppressWarnings("unchecked")
	public static <T> T getOrDefault(Map<String, ?> map, String key, T defaultValue) {
	    Object value = map.get(key);
	    return (T) (value != null ? value : defaultValue);
	}
}
