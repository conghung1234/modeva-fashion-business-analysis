import Image from "next/image";
import {atlasTile} from "@/lib/assets";

export function FashionImage({ src = "/media/everyday-collection.png", panel, alt, priority = false, className = "" }: {
  src?: string; panel: number; alt: string; priority?: boolean; className?: string;
}) {
  const atlas=atlasTile(src,panel);
  if(atlas)return <div className={`fashion-frame ${className}`}><div className="fashion-crop" style={{width:`min(100cqw, ${atlas.cellAspect*100}cqh)`,height:`min(${100/atlas.cellAspect}cqw, 100cqh)`}}><div className="fashion-strip" style={{width:`${atlas.columns*100}%`,height:`${atlas.rows*100}%`,transform:`translate(-${atlas.column*100/atlas.columns}%, -${atlas.row*100/atlas.rows}%)`}}><Image src={src} alt={alt} fill sizes="(max-width: 700px) 1600px, 2400px" priority={priority}/></div></div></div>;
  return <div className={`fashion-frame ${className}`}>
    <div className={panel === 0 ? "fashion-cover" : "fashion-crop"}><div className="fashion-strip" style={{ transform: `translateX(-${panel * 100 / 3}%)` }}>
      <Image src={src} alt={alt} fill sizes="(max-width: 700px) 300vw, 1800px" priority={priority} />
    </div></div>
  </div>;
}
