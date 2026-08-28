package com.soluvis.bake.core.common.vo;

import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.annotation.JsonSetter;
import com.fasterxml.jackson.annotation.Nulls;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@JsonIgnoreProperties(ignoreUnknown = true)
public class BaseVO {
	private String dataStatus;
	@JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd HH:mm:ss")
	private LocalDateTime createdAt;
	private String createdBy;
	@JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd HH:mm:ss")
	private LocalDateTime updatedAt;
	private String updatedBy;
	@JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd HH:mm:ss")
	private LocalDateTime deletedAt;
	private String deletedBy;
	@JsonSetter(nulls = Nulls.SKIP)
	@JsonProperty("__deleted__")
	private Boolean deleted = false;
	@JsonSetter(nulls = Nulls.SKIP)
	@JsonProperty("__created__")
	private Boolean created = false;
	@JsonSetter(nulls = Nulls.SKIP)
	@JsonProperty("__modified__")
	private Boolean modified = false;
	@JsonProperty("__originalIndex")
	private Long originalIndex;
	@JsonProperty("__index")
	private Long index;
}
