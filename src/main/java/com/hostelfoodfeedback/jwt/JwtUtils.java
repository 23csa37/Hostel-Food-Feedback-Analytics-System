package com.hostelfoodfeedback.jwt;

import com.hostelfoodfeedback.util.AppConstants;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;

@Component
public class JwtUtils {

    public JwtUtils() {
    }

    public String parseJwt(HttpServletRequest request) {
        String headerAuth = request.getHeader(AppConstants.JWT_HEADER);

        if (StringUtils.hasText(headerAuth) && headerAuth.startsWith(AppConstants.JWT_PREFIX)) {
            return headerAuth.substring(7);
        }

        return null;
    }
}
