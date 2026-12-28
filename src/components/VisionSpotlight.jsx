import React from 'react';
import { Eye, Compass, Youtube, ArrowRight } from 'lucide-react';
import './VisionSpotlight.css';

export default function VisionSpotlight({ data, established }) {
  return (
    <section className="rt-sec" id="scroll-bottom">
      <div className="rt-wrap rt-grid rt-about">
        {/* Left: Video Thumbnail Frame with floating Established badge */}
        <div className="rt-about-img rv rv-left">
          <a
            href={data.video.channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rt-about-video-link"
          >
            <img
              src={data.video.thumbnail}
              alt="Nexus Human Rights Video Preview"
            />
            <div className="rt-about-video-overlay" />
            <div className="rt-video-play">
              <Youtube size={28} />
            </div>
            <div className="rt-video-caption">
              <span>YOUTUBE CHANNEL</span>
              <p>{data.video.title}</p>
            </div>
          </a>
          <div className="since">
            <b>{established || '2018'}</b>
            Established
          </div>
        </div>

        {/* Right: Eyebrow, Oswald Heading, Lead Copy & Vision/Mission Cards */}
        <div className="rv rv-right">
          <span className="rt-eyebrow">{data.badge || 'OUR IMPACT'}</span>
          <h2 className="rt-about-heading">{data.title}</h2>
          <p className="rt-lead">{data.description}</p>

          <div className="rt-grid rt-mv" id="vision">
            <div className="rt-mv-card">
              <h4>
                <Eye size={17} /> {data.vision.title}
              </h4>
              <p>{data.vision.text}</p>
            </div>
            <div className="rt-mv-card">
              <h4>
                <Compass size={17} /> {data.mission.title}
              </h4>
              <p>{data.mission.text}</p>
            </div>
          </div>

          <div className="rt-about-cta">
            <a href="#our-work" className="rt-btn rt-btn-red">
              <span>Explore Our Work</span>
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
