import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";

/** An image that disappears if it can't load, including when it failed before React started. */
export default function Photo(props: ImgHTMLAttributes<HTMLImageElement>) {
  const image = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (image.current?.complete && !image.current.naturalWidth && props.loading !== "lazy") setFailed(true);
  }, [props.loading]);
  return failed ? null : <img ref={image} {...props} onError={() => setFailed(true)} />;
}
