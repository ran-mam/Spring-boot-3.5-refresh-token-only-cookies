package com.backend.app.dto;

import java.util.List;

public record UserInfoRes(
		Long id,
		String username,
		String email,
		List<String>roles){

}
