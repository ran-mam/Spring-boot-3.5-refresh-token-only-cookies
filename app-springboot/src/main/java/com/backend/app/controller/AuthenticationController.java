package com.backend.app.controller;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.backend.app.dto.AuthenticationReq;
import com.backend.app.dto.AuthenticationRes;
import com.backend.app.dto.RefreshTokenReq;
import com.backend.app.dto.RefreshTokenRes;
import com.backend.app.dto.RegisterReq;
import com.backend.app.service.AuthenticationService;
import com.backend.app.utils.CookieUtil;

import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/auth")
public class AuthenticationController {

    private final AuthenticationService authenticationService;
    
    @Value("${app.security.jwt.access-token-expiration}")
    private long accessTokenExpiration;
    
    @Value("${app.security.jwt.refresh-token-expiration}")
    private long refreshTokenExpiration;

    @PostMapping("/register")
    public ResponseEntity<AuthenticationRes> register(
            @Valid @RequestBody RegisterReq request) {
        return ResponseEntity.ok(authenticationService.register(request));
    }

    @PostMapping("/login")
    public ResponseEntity<?> authenticate(
            @Valid @RequestBody AuthenticationReq request, HttpServletResponse response) {
    	AuthenticationRes authRes =authenticationService.authenticate(request);
    	CookieUtil.addAccessTokenCookie(response, authRes.getAccessToken(),accessTokenExpiration);
    	CookieUtil.addRefreshTokenCookie(response, authRes.getRefreshToken(), refreshTokenExpiration);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/refresh")
    public ResponseEntity<?> refreshToken(
            @CookieValue(name = "refreshToken") String refreshToken, HttpServletResponse response) {
    	RefreshTokenRes refreshTokenRes = authenticationService.refreshToken(new RefreshTokenReq(refreshToken));
    	CookieUtil.addAccessTokenCookie(response, refreshTokenRes.getAccessToken(), accessTokenExpiration);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(@CookieValue(name = "refreshToken") String refreshToken, HttpServletResponse response) {
        authenticationService.logout(refreshToken);
        CookieUtil.clearCookie(response);
        return ResponseEntity.ok().build();
    }
}
