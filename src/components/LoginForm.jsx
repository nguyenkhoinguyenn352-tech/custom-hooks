import { useNavigate } from 'react-router-dom';
import useForm from '../hooks/formHooks';
import { useAuthentication } from '../hooks/apiHooks';

const LoginForm = () => {
    const { postLogin } = useAuthentication();
    const navigate = useNavigate();

    const initValues = {
        username: '',
        password: '',
    };

    const doLogin = async () => {
        try {
            const loginResult = await postLogin(inputs);
            console.log(loginResult);
            if (loginResult.token) {
                localStorage.setItem('token', loginResult.token);
                navigate('/');
            }
        } catch (error) {
            console.error('Login failed:', error);
        }
    };

    const { inputs, handleInputChange, handleSubmit } = useForm(
        doLogin,
        initValues
    );

    return (
        <>
            <h1>Login</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="loginuser">Username</label>
                    <input
                        name="username"
                        type="text"
                        id="loginuser"
                        onChange={handleInputChange}
                        autoComplete="username"
                    />
                </div>
                <div>
                    <label htmlFor="loginpassword">Password</label>
                    <input
                        name="password"
                        type="password"
                        id="loginpassword"
                        onChange={handleInputChange}
                        autoComplete="current-password"
                    />
                </div>
                <button type="submit">Login</button>
            </form>
        </>
    );
};

export default LoginForm;