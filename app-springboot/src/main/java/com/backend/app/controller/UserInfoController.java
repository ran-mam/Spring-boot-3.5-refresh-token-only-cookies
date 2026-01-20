package com.backend.app.controller;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.backend.app.dto.UserInfoRes;
import com.backend.app.modal.User;

@RestController
public class UserInfoController {
	
	@GetMapping("/api/me")
	public UserInfoRes me(Authentication authentication) {
		User user = (User) authentication.getPrincipal();
		return new UserInfoRes(
				user.getId(), 
				user.getUsername(), 
				user.getEmail(), 
				user.getRoles()
		);
	}
	
}
