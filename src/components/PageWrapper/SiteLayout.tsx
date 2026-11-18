import Header from "@components/Header";
import { Notifications } from "@components/Notifications";
import { FloatButton, Layout, theme } from "antd";
import { type CSSProperties, type FC, useContext } from "react";
import { Outlet } from "react-router";
import Footer from "@/components/Footer";
import { NotificationContext } from "@/contexts";

const rootStyle: CSSProperties = {
	minHeight: "100%",
	overflowX: "hidden",
	width: "100%",
};

const contentStyle: CSSProperties = {
	flex: 1,
	width: "100%",
	display: "flex",
	flexDirection: "column",
	margin: "0 auto",
	minHeight: "auto",
	padding: "24px 16px",
};

const SiteLayout: FC = () => {
	const { token } = theme.useToken();
	const { notifications } = useContext(NotificationContext);

	return (
		<Layout style={rootStyle}>
			<Notifications {...{ notifications }} />

			<Header />

			<Layout.Content style={{ ...contentStyle, maxWidth: token.screenXL }}>
				<Outlet />
				<FloatButton.BackTop
					style={{ insetInlineEnd: 24, zIndex: 10000, position: "absolute" }}
					shape={"square"}
					visibilityHeight={40}
				/>
			</Layout.Content>

			<Footer />
			<FloatButton.BackTop
				style={{ insetInlineEnd: 24 }}
				shape={"square"}
				visibilityHeight={40}
			/>
		</Layout>
	);
};

export default SiteLayout;
