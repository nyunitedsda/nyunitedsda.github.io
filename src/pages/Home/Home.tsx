import { PageAnnouncements, PageMinistries, sliderImages } from "@pages/Home";
import { Carousel, Flex, Image, theme } from "antd";
import type { FC } from "react";

const Home: FC = () => {
	const { token } = theme.useToken();
	return (
		<Flex
			vertical
			style={{ margin: "0px auto", maxWidth: token.screenXL, width: "100%" }}
		>
			{/* Image Slides */}

			<Image.PreviewGroup items={sliderImages.map((i) => i.src)}>
				<Carousel
					arrows
					adaptiveHeight
					style={{ borderRadius: "40px !important" }}
				>
					{sliderImages.map((i) => (
						<Image
							width={"100%"}
							key={i.src}
							src={i.src}
							alt={i.alt ?? `${i.src}-image`}
							style={{ borderRadius: "80px" }}
							styles={{
								image: {
									borderRadius: 8,
									boxShadow: token.boxShadowTertiary,
								},
							}}
						/>
					))}
				</Carousel>
			</Image.PreviewGroup>

			{/* Notification Slides */}
			<PageAnnouncements />

			{/* Ministries content */}
			<PageMinistries />
		</Flex>
	);
};

export default Home;
