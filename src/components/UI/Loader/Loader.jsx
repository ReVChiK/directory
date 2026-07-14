import ContentLoader from "react-content-loader";

export default function Loader(props) {
  return (
    <ContentLoader
      speed={2}
      width={309}
      height={126}
      viewBox="0 0 309 126"
      backgroundColor="#dbdbdb"
      foregroundColor="#29261e"
      {...props}
    >
      <rect x="106" y="14" rx="4" ry="4" width="120" height="20" />
      <circle cx="52" cy="52" r="40" />
      <rect x="106" y="40" rx="4" ry="4" width="120" height="20" />
      <rect x="106" y="67" rx="4" ry="4" width="120" height="20" />
    </ContentLoader>
  );
}
