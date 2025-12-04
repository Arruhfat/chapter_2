import Image from "next/image";

export default function Home() {
  return (
    <div className=" h-screen w-screen object-cover h-full ">
      <div>

      </div>
    <img src="http://png.pngtree.com/thumb_back/fh260/background/20220626/pngtree-background-abstract-hijau-keren-dan-kosong-image_1415518.jpg" alt=""
     className="w-full h-full object-cover"
    />
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-3xl font-bold">
        Welcome..
      </div>
    </div>
  );
}
