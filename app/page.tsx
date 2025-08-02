import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Home() {
  return (
    <div className="m-1">
      <h1 className="text-5xl">Lorem, ipsum.</h1>
      <Button className="text-4xl py-8" variant="default">
        Hello User
      </Button>
    </div>
  );
}
