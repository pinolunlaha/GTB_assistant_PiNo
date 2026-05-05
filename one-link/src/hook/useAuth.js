import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const useAuth = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const verifyToken = async () => {
            const token = localStorage.getItem('token');
            if (!token) {
                setIsLoading(false);
                navigate('assistant/login');
                return;
            }

            try {
                const response = await axios.post('/api/verify-token', {}, {
                    headers: {
                        'Authorization': token
                    }
                });
                if (response.data.message === 'Token is valid') {
                    setIsAuthenticated(true);
                   
                }
            } catch (error) {
                localStorage.removeItem('token');
                navigate('/login');
            } finally {
                setIsLoading(false);
            }
        };

        verifyToken();
    }, [navigate]);

    return { isAuthenticated, isLoading };
};

export default useAuth;