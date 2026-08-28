package com.soluvis.bake.core.common.vo;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.annotation.JsonSetter;
import com.fasterxml.jackson.annotation.Nulls;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@JsonIgnoreProperties(ignoreUnknown = true)
public class BaseSimpleVO {
	@JsonSetter(nulls = Nulls.SKIP)
	@JsonProperty("__deleted__")
	private Boolean deleted = false;
	@JsonSetter(nulls = Nulls.SKIP)
	@JsonProperty("__created__")
	private Boolean created = false;
	@JsonSetter(nulls = Nulls.SKIP)
	@JsonProperty("__modified__")
	private Boolean modified = false;
}
