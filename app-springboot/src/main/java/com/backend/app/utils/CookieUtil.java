package com.backend.app.utils;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletResponse;

public class CookieUtil {

	public static void addAccessTokenCookie(HttpServletResponse response, String token, long expiration) {
		Cookie cookie = new Cookie("accessToken", token);
		cookie.setHttpOnly(true);
		cookie.setSecure(false); // true in production HTTPS
		cookie.setPath("/");
		cookie.setMaxAge((int) expiration);
		response.addCookie(cookie);
	}

	public static void addRefreshTokenCookie(HttpServletResponse response, String token, long expiration) {
		Cookie cookie = new Cookie("refreshToken", token);
		cookie.setHttpOnly(true);
		cookie.setSecure(false); // true in production HTTPS
		cookie.setPath("/api/auth");
		cookie.setMaxAge((int) expiration);
		response.addCookie(cookie);
	}

	public static void clearCookie(HttpServletResponse response) {
		Cookie access = new Cookie("accessToken", null);
		Cookie refresh = new Cookie("refreshToken", null);
		access.setMaxAge(0);
		refresh.setMaxAge(0);
		access.setPath("/");
		refresh.setPath("/api/auth");
		response.addCookie(access);
	
		response.addCookie(refresh);
	}
}
