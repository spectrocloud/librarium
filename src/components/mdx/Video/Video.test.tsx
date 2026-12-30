import React from "react";
import { render, screen } from "@testing-library/react";
import Video from "./Video";

const src = "/assets/docs/videos/example.mp4";

describe("Video", () => {
  it("renders a looping, unmuted video with controls, 800 pixels wide, that plays inline", () => {
    // The test ID reaches the video element because the component passes its props on to it.
    render(<Video src={src} data-testid="video" />);

    const video = screen.getByTestId("video");
    expect(video).toBeInstanceOf(HTMLVideoElement);
    expect(video).toHaveAttribute("src", src);
    expect(video).toHaveAttribute("width", "800");
    expect(video).toHaveAttribute("height", "auto");
    expect(video).toHaveAttribute("controls");
    expect(video).toHaveAttribute("loop");
    expect(video).toHaveAttribute("playsinline");
    expect(video).not.toHaveAttribute("autoplay");
    // React sets muted as a property, not an attribute.
    expect(video).toHaveProperty("muted", false);
  });

  it("keeps its own playback settings when the page passes others", () => {
    render(<Video src={src} data-testid="video" autoPlay muted controls={false} loop={false} width={320} />);

    const video = screen.getByTestId("video");
    expect(video).not.toHaveAttribute("autoplay");
    expect(video).toHaveProperty("muted", false);
    expect(video).toHaveAttribute("controls");
    expect(video).toHaveAttribute("loop");
    expect(video).toHaveAttribute("width", "800");
  });
});
