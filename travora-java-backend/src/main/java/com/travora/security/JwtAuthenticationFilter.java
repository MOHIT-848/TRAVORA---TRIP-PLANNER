package com.travora.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import java.io.IOException;
import java.util.List;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {
    private final JwtService jwtService;
    public JwtAuthenticationFilter(JwtService jwtService) { this.jwtService = jwtService; }

   @Override
protected void doFilterInternal(
        HttpServletRequest request,
        HttpServletResponse response,
        FilterChain chain
) throws ServletException, IOException {

    System.out.println("JWT Filter: " + request.getMethod()
            + " " + request.getRequestURI());

    String header = request.getHeader("Authorization");

    System.out.println("Authorization header present: "
            + (header != null));

    if (header != null && header.startsWith("Bearer ")) {
        try {
            Long userId = jwtService.getUserId(header.substring(7));

            System.out.println("JWT valid. User ID: " + userId);

            var authentication =
                    new UsernamePasswordAuthenticationToken(
                            userId,
                            null,
                            List.of(new SimpleGrantedAuthority("ROLE_USER"))
                    );

            SecurityContextHolder.getContext()
                    .setAuthentication(authentication);

            System.out.println("Authentication set: "
                    + authentication.isAuthenticated());

        } catch (Exception e) {
            System.out.println("JWT ERROR: " + e.getMessage());
            SecurityContextHolder.clearContext();
        }
    }

    chain.doFilter(request, response);
}
}
