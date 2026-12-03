
import Image from "next/image";

type Props = {
  textSize: string;
  logoSize: string;
};
function Logo(props: Props) {
  return (
    <div className={`flex relative items-center gap-1 ${props.logoSize}`}>
      <Image fill alt={"./placeholder.png"} className="w-full h-full object-cover"  src={'/logo.png'} />
     
    </div>
  );
}

export default Logo;
