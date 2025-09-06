import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Logo from '../components/Logo';
import { Input } from '../components/Input';
import Button from '../components/Button';
import { ArrowUturnLeftIcon } from '../components/icons';

const LoginPage: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const auth = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/admin';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    setTimeout(() => { // Simulate async login
        const success = auth.login({ username, password });
        if (success) {
            navigate(from, { replace: true });
        } else {
            setError('Usuário ou senha inválidos.');
        }
        setIsLoading(false);
    }, 500);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 animate-fade-in p-4">
      <div className="w-full max-w-md mx-auto">
        <div className="flex justify-center mb-8">
            <Logo />
        </div>
        <div className="bg-gray-800 p-8 shadow-2xl shadow-black/30 border-t-4 border-red-600">
          <h1 className="text-2xl font-black text-center uppercase text-white mb-2">Acesso Restrito</h1>
          <p className="text-center text-gray-400 mb-6">Por favor, insira suas credenciais.</p>
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Usuário"
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <Input
              label="Senha"
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            <Button type="submit" className="w-full py-3 text-base" disabled={isLoading}>
              {isLoading ? 'Entrando...' : 'Entrar'}
            </Button>
          </form>
        </div>
        <div className="text-center mt-6">
            <Link to="/" className="text-gray-400 hover:text-red-500 transition-colors text-sm flex items-center justify-center gap-2">
                <ArrowUturnLeftIcon className="w-4 h-4" />
                <span>Voltar ao Site</span>
            </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;