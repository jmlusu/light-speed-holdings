import React from 'react';
import { leadership } from '../../../data/leadership';
import { humanAuthorityStatement } from '../../../data/shipped/company';
import { roleBreakdown } from '../../../data/shipped/company';
import { ImagePlaceholder } from './ImagePlaceholder';

const LEADER_STORY =
  "Designed the HAOMTGV operating model and LightSpeed's AI-native company-building strategy. Directs the 90-role agent workforce and retains final authority over Tier 5 governance decisions.";

/**
 * One human, many agents. The founder's portrait is the only unresolved image
 * slot on the homepage, so it is reserved at 4:5 with a designed plate.
 */
export const HumanAuthority: React.FC = () => {
  const leader = leadership[0];

  return (
    <section className="hp-section hp-light" aria-labelledby="hp-authority-title">
      <div className="hp-wrap hp-authority-grid">
        <figure className="hp-authority-figure">
          <ImagePlaceholder
            ratio="4 / 5"
            label="Founder portrait"
            description="Editorial portrait of Jack Mlusu, Founder & CEO, shot against a dark architectural interior. Vertical 4:5, eye-level, generous headroom, consistent with the navy/cyan cinematic palette."
          />
          <figcaption className="hp-who-media-note">
            <span>Human authority</span>
            <span>Tier 5</span>
          </figcaption>
        </figure>

        <div className="hp-authority-copy">
          <div className="hp-kicker-row">
            <span className="hp-dot" aria-hidden="true" />
            <span className="hp-kicker hp-red">
              Leadership // Sovereign Human Direction
            </span>
          </div>

          <h2 id="hp-authority-title" className="hp-h2">
            Human Authority Behind the Platform
          </h2>

          <p className="hp-authority-quote">{humanAuthorityStatement}</p>

          <div className="hp-authority-founder">
            <div className="hp-authority-initials" aria-hidden="true">
              {leader.initials}
            </div>
            <div>
              <div className="hp-authority-name">{leader.name}</div>
              <div className="hp-authority-role">{leader.title}</div>
              <p className="hp-authority-bio">{LEADER_STORY}</p>
            </div>
          </div>

          <div className="hp-authority-counts">
            <div className="hp-authority-count">
              <b>{roleBreakdown.humanCeo}</b>
              <span>Human CEO</span>
            </div>
            <div className="hp-authority-count">
              <b>{roleBreakdown.aiAgents}</b>
              <span>AI Agents</span>
            </div>
            <div className="hp-authority-count">
              <b>{roleBreakdown.departments}</b>
              <span>Departments</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HumanAuthority;
