import { Image, ImageProps } from "expo-image";
import { styled } from "nativewind";

type ImageRendererProps = {
  className?: string;
} & ImageProps;

function ImageImpl({ ...props }: ImageRendererProps) {
  return <Image {...props} />;
}

const StyledImage = styled(ImageImpl, {
  className: {
    target: "style",
  },
});

export function ImageRenderer({ ...props }: ImageRendererProps) {
  return <StyledImage {...props} />;
}
