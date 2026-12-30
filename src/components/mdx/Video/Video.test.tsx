import React from "react";
import { render, screen } from "@testing-library/react";
import Video from "./Video";

describe("Displays Video component", () => {
  it("renders video element", () => {
    // The test ID reaches the video element because the component passes its props on to it.
    render(<Video src="/assets/docs/videos/example.mp4" data-testid="video" />);
    const videoElement = screen.getByTestId("video");
    expect(videoElement).toBeInstanceOf(HTMLVideoElement);
    expect(videoElement).toHaveAttribute("src", "/assets/docs/videos/example.mp4");
    expect(videoElement).toHaveAttribute("controls");
    expect(videoElement).toHaveAttribute("loop");
    expect(videoElement).not.toHaveAttribute("autoplay");
  });

  it("never plays on its own, even when the page asks it to", () => {
    render(<Video src="/assets/docs/videos/example.mp4" data-testid="video" autoPlay />);
    expect(screen.getByTestId("video")).not.toHaveAttribute("autoplay");
  });
});
