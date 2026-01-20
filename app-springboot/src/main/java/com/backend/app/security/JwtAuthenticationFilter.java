package com.backend.app.security;

import java.io.IOException;

import org.springframework.lang.NonNull;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import com.backend.app.service.JwtService;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class JwtAuthenticationFilter extends OncePerRequestFilter {

	private final JwtService jwtService;
	private final UserDetailsService userDetailsService;

//	@Override
//	protected boolean shouldNotFilter(@NonNull HttpServletRequest request) {
//		return request.getServletPath().equals("/api/auth/refresh")
//				|| request.getServletPath().equals("/api/auth/login")
//				|| request.getServletPath().equals("/api/auth/register")
//				|| request.getServletPath().equals("/api/auth/logout");
//	}

	@Override
	protected void doFilterInternal(@NonNull HttpServletRequest req, @NonNull HttpServletResponse res,
			@NonNull FilterChain filterChain) throws ServletException, IOException {

		if(req.getServletPath().contains("/api/auth")) {
			filterChain.doFilter(req, res);
			return;
		}
		
		final String jwt = extractAccessTokenFromCookie(req);
		final String username;

		if (jwt == null) {
			filterChain.doFilter(req, res);
			return;
		}

		try {

			username = jwtService.extractUsername(jwt);

			if (username != null &&
					SecurityContextHolder.getContext().getAuthentication() == null) {
				UserDetails userDetails = this.userDetailsService.loadUserByUsername(username);

				if (jwtService.isTokenValid(jwt, userDetails)) {
					UsernamePasswordAuthenticationToken authToken = new UsernamePasswordAuthenticationToken(userDetails,
							null, userDetails.getAuthorities());
					authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(req));
					SecurityContextHolder.getContext().setAuthentication(authToken);
				}
			}
			filterChain.doFilter(req, res);

		} catch (Exception e) {
			SecurityContextHolder.clearContext();

			res.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
			res.setContentType("application/json");
			res.getWriter().write("""
					{
					"error": "Unauthorized",
					"message" : "invalid or expired token"
					}
					""");
		}
	}

	private String extractAccessTokenFromCookie(HttpServletRequest req) {
		if (req.getCookies() != null) {

			for (Cookie cookie : req.getCookies())
				if (cookie.getName().equals("accessToken")) {
					return cookie.getValue();
				}
		}
		return null;
	}
}