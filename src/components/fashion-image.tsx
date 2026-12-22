import Image from "next/image";

export function FashionImage({ src = "/media/everyday-collection.png", panel, alt, priority = false, className = "" }: {
  src?: string; panel: 0 | 1 | 2; alt: string; priority?: boolean; className?: string;
}) {
  return <div className={`fashion-frame ${className}`}>
    <div className={panel === 0 ? "fashion-cover" : "fashion-crop"}><div className="fashion-strip" style={{ transform: `translateX(-${panel * 100 / 3}%)` }}>
      <Image src={src} alt={alt} fill sizes="(max-width: 700px) 300vw, 1800px" priority={priority} />
    </div></div>
  </div>;
}
