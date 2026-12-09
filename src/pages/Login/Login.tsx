import { useAuthentication } from "@hooks/auth";
import { routePaths } from "@hooks/routes";
import { Card, Flex, Typography } from "antd";
import type { CSSProperties, FC } from "react";
import { Navigate } from "react-router-dom";
import { AntLoginForm } from "@/forms";

const containerSx: CSSProperties = {
	borderRadius: 16,
	padding: 32,
	display: "flex",
	flexDirection: "column",
	gap: 16,
	width: '100%',
	maxWidth: '550px',
};

const headerSx: CSSProperties = {
	position: "relative",
	textAlign: "center",
	padding: "32px",
	gap: "16px",
};

const rootSx: CSSProperties = {
	alignItems: "center",
	height: "100%",
	justifyContent: "center",
	width: "100%",
	gap: "32px",
};

const AUTHENTICATION_HEADER = {
	title: "Login",
	subtitle: "Access to Admin account",
};

const Login: FC = () => {
	const { isAuthenticated } = useAuthentication();

	return isAuthenticated ? (
		<Navigate to={routePaths.ADMIN_USERS} replace />
	) : (
		<Flex vertical style={rootSx}>
			<Flex vertical style={headerSx}>
				<Typography.Title level={1} style={{ fontWeight: "bold", }}>
					{AUTHENTICATION_HEADER.title}
				</Typography.Title>
				<Typography.Title level={5}>{AUTHENTICATION_HEADER.subtitle}</Typography.Title>
			</Flex>

			<Card style={containerSx}>
				<AntLoginForm />
			</Card>
		</Flex>
	);
};

export default Login;
