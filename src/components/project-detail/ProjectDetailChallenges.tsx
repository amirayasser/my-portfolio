import { type ProjectTechnicalChallenge } from "@/content/types"

interface ProjectDetailChallengesProps {
  challenges: ProjectTechnicalChallenge[]
}

export default function ProjectDetailChallenges({
  challenges,
}: ProjectDetailChallengesProps) {
  if (challenges.length === 0) return null

  return (
    <section className="detail-challenges" aria-labelledby="challenges-title">
      <div className="detail-section-heading">
        <p className="eyebrow">Technical challenges</p>
        <span>{String(challenges.length).padStart(2, "0")}</span>
      </div>
      <h2 id="challenges-title" className="detail-section-title">
        Hard problems I worked through
      </h2>
      <div className="detail-challenge-grid">
        {challenges.map((item) => (
          <article key={item.title}>
            <h3>{item.title}</h3>
            <div className="challenge-detail">
              <p>
                <span className="challenge-label">Problem</span>{item.challenge}
              </p>
              <p>
                <span className="challenge-label">How it was addressed</span>{" "}
                {item.approach}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
