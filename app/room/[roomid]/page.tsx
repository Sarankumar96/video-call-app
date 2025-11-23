"use client";
import { useParams } from "next/navigation";
import { useRef, useEffect } from "react";

const Page = () => {
  const { roomid } = useParams();
  const containerRef = useRef<HTMLDivElement>(null);

  const myMeeting = async (element: HTMLDivElement) => {
    const { ZegoUIKitPrebuilt } = await import("@zegocloud/zego-uikit-prebuilt");

    const appID = 1790534153;
    const serverSecret = "2b6b53399e3907cd24156e2949aeac87";

    const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
      appID,
      serverSecret,
      roomid?.toString() || "",
      Date.now().toString(),
      "Saran"
    );

    const zp = ZegoUIKitPrebuilt.create(kitToken);
    zp.joinRoom({
      container: element,
      sharedLinks: [
        {
          name: "Personal link",
          url:
            window.location.protocol +
            "//" +
            window.location.host +
            window.location.pathname +
            "?roomId=" +
            roomid,
        },
      ],
      scenario: {
        mode: ZegoUIKitPrebuilt.OneONoneCall,
      },
    });
  };

  useEffect(() => {
    if (!containerRef.current) return;
    myMeeting(containerRef.current);
  }, [roomid]);

  return <div ref={containerRef} style={{ height: "95vh", width: "95vw" }} />;
};

export default Page;
