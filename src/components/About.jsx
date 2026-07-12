import PhotoDisplay from './PhotoDisplay';

export default function About({ id, role, location, tagline, currentPosts, sectionId }) {
    return (
        <section className="panel about" data-id={id} id={id}>
            <div className="kanji-watermark" aria-hidden="true">概要</div>
            <PhotoDisplay sectionId={sectionId} />
            <div className="content-area">
                <div className="section-header">
                    <h2>About Me</h2>
                </div>

                <div className="about-content">
                    <h3 className="about-role" style={{ animationDelay: '0.2s' }}>{role}</h3>
                    <p className="about-location" style={{ animationDelay: '0.3s' }}>{location}</p>
                    <p className="about-tagline" style={{ animationDelay: '0.4s' }}>{tagline}</p>
                </div>

                <div className="current-posts" style={{ animation: 'fadeSlideIn 0.8s ease 0.5s forwards', opacity: 0 }}>
                    <h3>Current Posts & Involvements</h3>
                    <ul>
                        {currentPosts.map((post, index) => (
                            <li
                                key={post}
                                style={{ animation: `fadeSlideIn 0.8s ease ${0.6 + index * 0.1}s forwards`, opacity: 0 }}
                            >
                                {post}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
