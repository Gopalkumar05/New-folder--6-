// // services/authService.js
// import api from './api';
// import { API_ENDPOINTS, AUTH_TOKEN_KEY, USER_DATA_KEY,API_BASE_URL } from './config';

// class AuthService {

// async login(username, password) {
//   console.log('authService: Login started', { username });
  
//   try {
//     console.log('authService: Making API call to:', `${API_BASE_URL}${API_ENDPOINTS.AUTH.LOGIN}`);
    
//     const response = await api.post(API_ENDPOINTS.AUTH.LOGIN, {
//       username,
//       password,
//     });

//     console.log('authService: Raw response:', response);
//     console.log('authService: Response data:', response.data);

//     if (response.data && response.data.success) {
//       console.log('authService: Login successful, setting session');
//       this.setSession(response.data);
//       console.log('authService: Token stored:', localStorage.getItem(AUTH_TOKEN_KEY));
//     }

//     return response.data;
//   } catch (error) {
//     console.error('authService: Login error details:', {
//       message: error.message,
//       response: error.response?.data,
//       status: error.response?.status,
//       stack: error.stack
//     });
//     throw this.handleError(error);
//   }
// }

//   async register(userData) {
//     try {
//       const response = await api.post(API_ENDPOINTS.AUTH.REGISTER, userData);
      
//       if (response.data.success) {
//         this.setSession(response.data);
//       }
      
//       return response.data;
//     } catch (error) {
//       throw this.handleError(error);
//     }
//   }

//   async logout() {
//     try {
//       await api.post(API_ENDPOINTS.AUTH.LOGOUT);
//     } catch (error) {
//       console.error('Logout error:', error);
//     } finally {
//       this.clearSession();
//     }
//   }

//   async getCurrentUser() {
//     try {
//       const response = await api.get(API_ENDPOINTS.AUTH.ME);
//       return response.data;
//     } catch (error) {
//       throw this.handleError(error);
//     }
//   }

//   async refreshToken() {
//     try {
//       const refreshToken = localStorage.getItem('refreshToken');
//       const response = await api.post(API_ENDPOINTS.AUTH.REFRESH_TOKEN, {
//         refreshToken,
//       });
      
//       if (response.data.token) {
//         localStorage.setItem(AUTH_TOKEN_KEY, response.data.token);
//       }
      
//       return response.data;
//     } catch (error) {
//       this.clearSession();
//       throw this.handleError(error);
//     }
//   }

//   async forgotPassword(email) {
//     try {
//       const response = await api.post(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, { email });
//       return response.data;
//     } catch (error) {
//       throw this.handleError(error);
//     }
//   }

//   async verifyOTP(email, otp) {
//     try {
//       const response = await api.post(API_ENDPOINTS.AUTH.VERIFY_OTP, { email, otp });
//       return response.data;
//     } catch (error) {
//       throw this.handleError(error);
//     }
//   }

//   async resetPassword(resetToken, newPassword, confirmPassword) {
//     try {
//       const response = await api.post(API_ENDPOINTS.AUTH.RESET_PASSWORD, {
//         resetToken,
//         newPassword,
//         confirmPassword,
//       });
//       return response.data;
//     } catch (error) {
//       throw this.handleError(error);
//     }
//   }

//   setSession(data) {
//     if (data.token) {
//       localStorage.setItem(AUTH_TOKEN_KEY, data.token);
//     }
//     if (data.refreshToken) {
//       localStorage.setItem('refreshToken', data.refreshToken);
//     }
//     if (data.user) {
//       localStorage.setItem(USER_DATA_KEY, JSON.stringify(data.user));
//     }
//   }

//   clearSession() {
//     localStorage.removeItem(AUTH_TOKEN_KEY);
//     localStorage.removeItem('refreshToken');
//     localStorage.removeItem(USER_DATA_KEY);
//   }

//   isAuthenticated() {
//     return !!localStorage.getItem(AUTH_TOKEN_KEY);
//   }

//   getCurrentUserFromStorage() {
//     const userData = localStorage.getItem(USER_DATA_KEY);
//     return userData ? JSON.parse(userData) : null;
//   }

//   getToken() {
//     return localStorage.getItem(AUTH_TOKEN_KEY);
//   }

//   handleError(error) {
//     if (error.response) {
//       return {
//         message: error.response.data?.message || 'An error occurred',
//         errors: error.response.data?.errors || null,
//         status: error.response.status,
//       };
//     } else if (error.request) {
//       return {
//         message: 'No response from server. Please check your connection.',
//         status: 503,
//       };
//     } else {
//       return {
//         message: error.message || 'Network error occurred',
//         status: 500,
//       };
//     }
//   }
// }

// const authService = new AuthService();
// export default authService;

import api from './api';
import { API_ENDPOINTS, AUTH_TOKEN_KEY, USER_DATA_KEY } from './config';

class AuthService {
  async login(loginData) {
    console.log('Login started', { ...loginData, password: '***' });
    
    try {
      const requestBody = {
        password: loginData.password
      };
      
      if (loginData.email && loginData.email.trim() !== '') {
        requestBody.email = loginData.email.trim();
      } else if (loginData.username && loginData.username.trim() !== '') {
        requestBody.username = loginData.username.trim();
      } else {
        throw new Error('Either username or email is required');
      }
      
      const response = await api.post(API_ENDPOINTS.AUTH.LOGIN, requestBody);

      if (response.data && response.data.success) {
        this.setSession(response.data);
      }

      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async logout() {
    try {
      await api.post(API_ENDPOINTS.AUTH.LOGOUT);
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      this.clearSession();
    }
  }

  async getCurrentUser() {
    try {
      const response = await api.get(API_ENDPOINTS.AUTH.ME);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  setSession(data) {
    if (data.token) {
      localStorage.setItem(AUTH_TOKEN_KEY, data.token);
    }
    if (data.user) {
      localStorage.setItem(USER_DATA_KEY, JSON.stringify(data.user));
    }
  }

  clearSession() {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(USER_DATA_KEY);
  }

  isAuthenticated() {
    return !!localStorage.getItem(AUTH_TOKEN_KEY);
  }

  getCurrentUserFromStorage() {
    const userData = localStorage.getItem(USER_DATA_KEY);
    return userData ? JSON.parse(userData) : null;
  }

  handleError(error) {
    if (error.response) {
      return new Error(error.response.data?.message || 'An error occurred');
    } else if (error.request) {
      return new Error('No response from server. Please check your connection.');
    } else {
      return new Error(error.message || 'Network error occurred');
    }
  }
}

const authService = new AuthService();
export default authService;