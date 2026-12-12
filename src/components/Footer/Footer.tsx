import {
	MailFilled,
	MailOutlined,
	PhoneOutlined,
	YoutubeOutlined,
} from "@ant-design/icons";
import {
	FooterContact,
	FooterSegment,
	FooterServiceTime,
	FooterSocial,
} from "@components/Footer";
import footer from "@constants/footer";
import { useMenuItems } from "@hooks/routes";
import { Col, Divider, Layout, Listy, Row, Typography, theme } from "antd";
import dayjs from "dayjs";
import { type FC, type ReactNode, useMemo } from "react";
import { Link } from "react-router";

const iconMap: Record<string, ReactNode> = {
	YouTube: <YoutubeOutlined style={{ fontSize: "1.125rem", color: "red" }} />,
	Phone: <PhoneOutlined style={{ fontSize: "large" }} />,
	Email: <MailFilled style={{ fontSize: "large" }} />,
	Mail: <MailOutlined style={{ fontSize: "large" }} />,
};

const columnSize = {
	xs: { flex: "100%" },
	sm: { flex: "50%" },
	lg: { flex: "25%" },
};

const Footer: FC = () => {
	const { activeMenu } = useMenuItems();
	const { token } = theme.useToken();

	const menuList = useMemo(
		() =>
			activeMenu.flatMap((curr) =>
				curr.children
					? curr.children.map(({ name, path }) => ({ name, path }))
					: [{ name: curr.name, path: curr.path }]
			),
		[activeMenu]
	);

	return (
		<Layout.Footer>
			<Row
				justify={{ xs: "start", sm: "center" }}
				style={{ maxWidth: token.screenXL, margin: "auto" }}
			>
				{/* Social Media */}
				<Col {...columnSize}>
					<FooterSocial iconMap={iconMap} />
				</Col>
				{/* Menu */}
				<Col {...columnSize}>
					<FooterSegment title={footer.QUICK_LINKS}>
						<Listy
							items={menuList}
							rowKey={"name"}
							itemRender={
								(({ name, path }) => (
									<Link
										style={{ color: token.colorPrimaryText }}
										to={path}
									>
										{name}
									</Link>
								))
							}

							styles={{
								item: {
									padding: 0,
									borderBottom: "none",
								}
							}}
						/>

					</FooterSegment>
				</Col>

				{/* Services */}
				<Col {...columnSize}>
					<FooterServiceTime />
				</Col>

				{/* Contacts */}
				<Col {...columnSize}>
					<FooterContact iconMap={iconMap} />
				</Col>
			</Row>

			<Divider
				style={{
					backgroundColor: token.colorPrimaryBorder,
				}}
			/>

			<Row justify={"center"} style={{ color: token.colorPrimaryText }}>
				<Typography.Text style={{ color: "inherit" }}>
					&copy; {`${dayjs().year()} `}
				</Typography.Text>
				<Typography.Text
					style={{
						fontWeight: "bold",
						fontStyle: "italic",
						paddingLeft: "4px",
						color: "inherit",
					}}
				>
					{footer.WEBSITE_TITLE}
				</Typography.Text>
				<Typography.Text style={{ color: "inherit" }}>
					{". All rights reserved"}
				</Typography.Text>
			</Row>
		</Layout.Footer>
	);
};

export default Footer;
