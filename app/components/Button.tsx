import { ReactNode } from "react";
import YouTube from "../../public/363fed9e13bec302b3d52031b1a2cf31.jpg";
import MP3 from "../../public/mp3-audio-file-svgrepo-com.svg";
import Text from "../../public/text.png";

export default function Button({ content }: { content: ReactNode }) {
  return (
    <div className="flex items-center p-4 w-auto h-auto">
      <button>{content}</button>
    </div>
  );
}
