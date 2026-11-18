"use client";

import { LockOutlined } from "@ant-design/icons";
import { routePaths } from "@hooks/routes";
import Box from "@mui/material/Box";
import Button, { type ButtonProps } from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import type { SxProps, Theme } from "@mui/material/styles";
import { Typography } from "antd";
import { type CSSProperties, type FC, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { AppProvider } from "@/components";
import { PERMISSION_ERROR } from "../constants";

const actionSx: SxProps<Theme> = {
	display: "flex",
	justifyContent: "center",
	alignItems: "center",
	gap: 3,
	flexWrap: "wrap",
	p: 2,
	width: "100%",
};

const errorIconSx: CSSProperties = {
	fontSize: 80,
	color: "warning.main",
	marginBottom: 16,
};

const rootSx: SxProps<Theme> = {
	textAlign: "center",
	width: "100%",
	alignItems: "center",
	justifyContent: "center",
	flexGrow: 1,
	gap: 3,
	"& .MuiTypography-root": {
		color: "text.primary",
	},
};


const { ERROR_MSG, APOLOGY_MSG, DESCRIPTION_MSG, BUTTONS } = PERMISSION_ERROR;

const UnauthorizedError: FC = () => {
	const navigate = useNavigate();

	const refreshPage = useCallback(() => {
		window.location.reload();
	}, []);

	const redirectUser = useCallback(
		(path: "home" | "login") => {
			if (path === "home") {
				navigate(routePaths.HOME, { replace: true });
			} else if (path === "login") {
				navigate(routePaths.LOGIN, { replace: true });
			}
		},
		[navigate],
	);

	return (
		<AppProvider>
			<Stack spacing={3} sx={rootSx} className="fade-in">
				<Stack alignItems={"center"} spacing={2}>
					<LockOutlined style={errorIconSx} />
					<Typography.Title level={1} >
						{ERROR_MSG}
					</Typography.Title>
				</Stack>

				<Stack spacing={2} alignItems="center">
					<Typography.Title level={4} color={"secondary"}>
						{APOLOGY_MSG}
					</Typography.Title>

					<Typography.Text style={{ color: "secondary", maxWidth: 600 }}>
						{DESCRIPTION_MSG}
					</Typography.Text>
				</Stack>

				<Box sx={actionSx}>
					{BUTTONS.map(({ action, color, icon, label, variant, to }) => (
						<Button
							color={(color ?? "primary") as ButtonProps["color"]}
							onClick={() => {
								if (action === "refresh") refreshPage();
								else if (action === "redirect")
									redirectUser(to as "home" | "login");
							}}
							key={label}
							startIcon={icon}
							variant={(variant ?? "outlined") as ButtonProps["variant"]}
						>
							{label}
						</Button>
					))}
				</Box>
			</Stack>
		</AppProvider>
	);
};

export default UnauthorizedError;
