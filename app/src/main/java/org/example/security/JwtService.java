
package org.example.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.util.Date;

@Service
public class JwtService {

    private final SecretKey secretKey =
            Keys.hmacShaKeyFor(
                    "my-super-secret-key-for-banking-system-123456789"
                            .getBytes()
            );

    private final long accessTokenExpiration = 3 * 60 * 1000;

    private final long refreshTokenExpiration =
            15L * 24 * 60 * 60 * 1000;

    public String generateAccessToken(String email) {
        return Jwts.builder()
                .subject(email)
                .claim("tokenType", "access")
                .issuedAt(new Date())
                .expiration(new Date(
                        System.currentTimeMillis() + accessTokenExpiration
                ))
                .signWith(secretKey)
                .compact();
    }

    public String generateRefreshToken(String email) {
        return Jwts.builder()
                .subject(email)
                .claim("tokenType", "refresh")
                .issuedAt(new Date())
                .expiration(new Date(
                        System.currentTimeMillis() + refreshTokenExpiration
                ))
                .signWith(secretKey)
                .compact();
    }

    private Claims extractClaims(String token) {
        return Jwts.parser()
                .verifyWith(secretKey)
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }

    public String extractEmail(String token) {
        return extractClaims(token).getSubject();
    }

    public boolean isAccessTokenValid(String token) {
        try {
            Claims claims = extractClaims(token);

            return "access".equals(claims.get("tokenType", String.class))
                    && claims.getSubject() != null;

        } catch (Exception e) {
            return false;
        }
    }

    public boolean isRefreshTokenValid(String token) {
        try {
            Claims claims = extractClaims(token);

            return "refresh".equals(claims.get("tokenType", String.class))
                    && claims.getSubject() != null;

        } catch (Exception e) {
            return false;
        }
    }
}
