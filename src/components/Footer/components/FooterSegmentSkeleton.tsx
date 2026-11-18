import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";
import type { SxProps, Theme } from "@mui/material/styles";
import { Typography } from "antd";
import type { FC } from "react";

const contentSx: SxProps<Theme> = {
	color: "inherit",
	display: "flex",
	flexDirection: "column",
	fontSize: (theme) => `${theme.typography.body2.fontSize} !important`,
	gap: 1,
};

const FooterSegmentSkeleton: FC = () => (
	<>
		<Typography.Title level={5} style={{ fontWeight: "bold", marginBottom: 16, fontFamily: "inter" }}>
			<Skeleton width={120} height={28} />
		</Typography.Title>
		<Typography.Text style={{ marginBottom: 16 }}>
			<Skeleton width={180} height={20} />
		</Typography.Text>
		<Box sx={contentSx}>
			<Skeleton width="80%" height={18} />
			<Skeleton width="60%" height={18} />
			<Skeleton width="70%" height={18} />
		</Box>
	</>
);

export default FooterSegmentSkeleton;
