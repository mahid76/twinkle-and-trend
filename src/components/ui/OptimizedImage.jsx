import { memo } from "react";

const ASPECT_DIMS = {
	"1/1": { w: 1, h: 1 },
	"4/5": { w: 4, h: 5 },
	"16/9": { w: 16, h: 9 },
	"16/5": { w: 16, h: 5 },
	"3/4": { w: 3, h: 4 },
};

/**
 * A layout-stable image wrapper for local project assets.
 * It reserves the image's aspect ratio before the file loads to prevent CLS.
 */
const OptimizedImage = memo(({
	src,
	alt,
	priority = false,
	aspectRatio = "4/5",
	className = "",
	wrapClass = "",
	fill = true,
	onContextMenu,
	...rest
}) => {
	const dims = ASPECT_DIMS[aspectRatio] ?? { w: 4, h: 5 };
	const width = 400;
	const height = Math.round((width * dims.h) / dims.w);

	return (
		<div
			className={`relative overflow-hidden ${wrapClass}`}
			style={{ aspectRatio }}
		>
			<img
				src={src}
				alt={alt}
				loading={priority ? "eager" : "lazy"}
				fetchPriority={priority ? "high" : "auto"}
				decoding={priority ? "sync" : "async"}
				draggable="false"
				width={width}
				height={height}
				onContextMenu={onContextMenu ?? ((event) => event.preventDefault())}
				onDragStart={(event) => event.preventDefault()}
				className={`${fill ? "absolute inset-0 w-full h-full object-cover" : ""} ${className}`}
				{...rest}
			/>
		</div>
	);
});

OptimizedImage.displayName = "OptimizedImage";
export default OptimizedImage;
