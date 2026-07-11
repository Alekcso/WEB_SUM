import React, { useState } from 'react';
import { 
  Form, 
  Input, 
  Button, 
  Card, 
  Typography, 
  Alert,
  Layout,
  Row,
  Col
} from 'antd';
import { 
  UserOutlined, 
  LockOutlined, 
  RocketOutlined,
  EyeInvisibleOutlined,
  EyeTwoTone
} from '@ant-design/icons';
import { useAuth } from '../context/AuthContext';
import '../styles/login.css';

const { Title, Text } = Typography;
const { Content } = Layout;

const LoginPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { login } = useAuth();

  const onFinish = async (values: { login: string; password: string }) => {
    try {
      setLoading(true);
      setError(null);
      await login(values.login, values.password);
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Ошибка при входе';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout className="login-layout">
      <Content className="login-content">
        <Row justify="center" align="middle" className="login-row">
          <Col xs={22} sm={20} md={16} lg={10} xl={8}>
            <Card className="login-card" bordered={false}>
              <div className="login-header">
                <div className="login-logo">
                  <RocketOutlined className="logo-icon" />
                  <Title level={2} className="logo-text">
                    Version Control
                  </Title>
                </div>
                <Text type="secondary" className="login-subtitle">
                  Войдите в систему для управления версиями проектов
                </Text>
              </div>

              {error && (
                <Alert
                  message={error}
                  type="error"
                  showIcon
                  className="login-error"
                  closable
                  onClose={() => setError(null)}
                />
              )}

              <Form
                name="login"
                layout="vertical"
                onFinish={onFinish}
                autoComplete="off"
                size="large"
                className="login-form"
                initialValues={{ login: '', password: '' }}
              >
                <Form.Item
                  name="login"
                  label="Логин или email"
                  rules={[
                    { required: true, message: 'Введите логин или email' },
                    { min: 3, message: 'Минимум 3 символа' },
                  ]}
                  hasFeedback
                >
                  <Input
                    prefix={<UserOutlined className="input-prefix" />}
                    placeholder="Введите ваш логин или email"
                    disabled={loading}
                    size="large"
                  />
                </Form.Item>

                <Form.Item
                  name="password"
                  label="Пароль"
                  rules={[
                    { required: true, message: 'Введите пароль' },
                    { min: 6, message: 'Пароль должен быть не менее 6 символов' },
                  ]}
                  hasFeedback
                >
                  <Input.Password
                    prefix={<LockOutlined className="input-prefix" />}
                    placeholder="Введите ваш пароль"
                    disabled={loading}
                    size="large"
                    iconRender={(visible) => 
                      visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
                    }
                  />
                </Form.Item>

                <Form.Item className="login-actions">
                  <Button
                    type="primary"
                    htmlType="submit"
                    block
                    loading={loading}
                    disabled={loading}
                    size="large"
                    className="login-button"
                  >
                    {loading ? 'Вход...' : 'Войти'}
                  </Button>
                </Form.Item>
              </Form>

              <div className="login-footer">
                <Text type="secondary" className="footer-text">
                  © 2026 Version Control Portal
                </Text>
              </div>
            </Card>
          </Col>
        </Row>
      </Content>
    </Layout>
  );
};

export default LoginPage;